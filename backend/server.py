from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Blog Models
class Comment(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    author_name: str
    author_email: Optional[str] = None
    comment_text: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class BlogPost(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    content: str
    excerpt: str
    category: str
    tags: List[str]
    author: str = "Tanmoy Sarkar"
    date: datetime = Field(default_factory=datetime.utcnow)
    likes: int = 0
    comments: List[Comment] = []
    published: bool = True

class BlogPostCreate(BaseModel):
    title: str
    content: str
    excerpt: str
    category: str
    tags: List[str]
    published: bool = True

class CommentCreate(BaseModel):
    author_name: str
    author_email: Optional[str] = None
    comment_text: str

# Project Models
class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    category: str
    description: str
    technologies: List[str]
    github: Optional[str] = None
    live_url: Optional[str] = None
    highlights: List[str]

class ProjectCreate(BaseModel):
    title: str
    category: str
    description: str
    technologies: List[str]
    github: Optional[str] = None
    live_url: Optional[str] = None
    highlights: List[str]

# Experience Models
class Experience(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    company: str
    position: str
    location: str
    period: str
    type: str
    responsibilities: List[str]
    skills: List[str]

class ExperienceCreate(BaseModel):
    company: str
    position: str
    location: str
    period: str
    type: str
    responsibilities: List[str]
    skills: List[str]

# Profile Settings Model
class ProfileSettings(BaseModel):
    profile_image_url: str

class ProfileSettingsUpdate(BaseModel):
    profile_image_url: str

# Blog API Endpoints
@api_router.get("/blog/posts", response_model=List[BlogPost])
async def get_blog_posts(category: Optional[str] = None):
    """Get all published blog posts"""
    query = {"published": True}
    if category and category != "all":
        query["category"] = category
    
    posts = await db.blog_posts.find(query, {"_id": 0}).sort("date", -1).to_list(1000)
    
    # Convert ISO string dates back to datetime objects
    for post in posts:
        if isinstance(post.get('date'), str):
            post['date'] = datetime.fromisoformat(post['date'])
        if 'comments' in post:
            for comment in post['comments']:
                if isinstance(comment.get('created_at'), str):
                    comment['created_at'] = datetime.fromisoformat(comment['created_at'])
    
    return posts

@api_router.get("/blog/posts/{post_id}", response_model=BlogPost)
async def get_blog_post(post_id: str):
    """Get a single blog post by ID"""
    post = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    
    # Convert ISO string dates back to datetime objects
    if isinstance(post.get('date'), str):
        post['date'] = datetime.fromisoformat(post['date'])
    if 'comments' in post:
        for comment in post['comments']:
            if isinstance(comment.get('created_at'), str):
                comment['created_at'] = datetime.fromisoformat(comment['created_at'])
    
    return post

@api_router.post("/blog/posts", response_model=BlogPost)
async def create_blog_post(post: BlogPostCreate):
    """Create a new blog post"""
    blog_post = BlogPost(**post.model_dump())
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = blog_post.model_dump()
    doc['date'] = doc['date'].isoformat()
    for comment in doc['comments']:
        comment['created_at'] = comment['created_at'].isoformat()
    
    await db.blog_posts.insert_one(doc)
    return blog_post

@api_router.post("/blog/posts/{post_id}/like")
async def like_blog_post(post_id: str):
    """Increment likes on a blog post"""
    result = await db.blog_posts.update_one(
        {"id": post_id},
        {"$inc": {"likes": 1}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Blog post not found")
    
    post = await db.blog_posts.find_one({"id": post_id}, {"_id": 0, "likes": 1})
    return {"likes": post["likes"]}

@api_router.post("/blog/posts/{post_id}/comments", response_model=Comment)
async def add_comment(post_id: str, comment: CommentCreate):
    """Add a comment to a blog post"""
    # Check if post exists
    post = await db.blog_posts.find_one({"id": post_id})
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    
    # Create comment
    new_comment = Comment(**comment.model_dump())
    comment_dict = new_comment.model_dump()
    comment_dict['created_at'] = comment_dict['created_at'].isoformat()
    
    # Add comment to post
    await db.blog_posts.update_one(
        {"id": post_id},
        {"$push": {"comments": comment_dict}}
    )
    
    return new_comment

@api_router.delete("/blog/posts/{post_id}")
async def delete_blog_post(post_id: str):
    """Delete a blog post"""
    result = await db.blog_posts.delete_one({"id": post_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Blog post not found")
    
    return {"message": "Blog post deleted successfully"}

# Projects API Endpoints
@api_router.get("/projects", response_model=List[Project])
async def get_projects(category: Optional[str] = None):
    """Get all projects"""
    query = {}
    if category and category != "all":
        query["category"] = category
    
    projects = await db.projects.find(query, {"_id": 0}).to_list(1000)
    return projects

@api_router.post("/projects", response_model=Project)
async def create_project(project: ProjectCreate):
    """Create a new project"""
    new_project = Project(**project.model_dump())
    doc = new_project.model_dump()
    await db.projects.insert_one(doc)
    return new_project

@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str):
    """Delete a project"""
    result = await db.projects.delete_one({"id": project_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    
    return {"message": "Project deleted successfully"}

# Experience API Endpoints
@api_router.get("/experience", response_model=List[Experience])
async def get_experience():
    """Get all work experience"""
    experiences = await db.experiences.find({}, {"_id": 0}).to_list(1000)
    return experiences

@api_router.post("/experience", response_model=Experience)
async def create_experience(experience: ExperienceCreate):
    """Create a new work experience"""
    new_experience = Experience(**experience.model_dump())
    doc = new_experience.model_dump()
    await db.experiences.insert_one(doc)
    return new_experience

@api_router.delete("/experience/{experience_id}")
async def delete_experience(experience_id: str):
    """Delete a work experience"""
    result = await db.experiences.delete_one({"id": experience_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Experience not found")
    
    return {"message": "Experience deleted successfully"}

# Profile Settings API Endpoints
@api_router.get("/profile/settings")
async def get_profile_settings():
    """Get profile settings"""
    settings = await db.profile_settings.find_one({}, {"_id": 0})
    if not settings:
        # Return default profile image
        return {"profile_image_url": "https://customer-assets.emergentagent.com/job_career-canvas-216/artifacts/f0ebt433_Tanmoy_Pic.jpeg"}
    return settings

@api_router.put("/profile/settings")
async def update_profile_settings(settings: ProfileSettingsUpdate):
    """Update profile settings"""
    result = await db.profile_settings.update_one(
        {},
        {"$set": settings.model_dump()},
        upsert=True
    )
    return {"message": "Profile settings updated successfully", **settings.model_dump()}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()