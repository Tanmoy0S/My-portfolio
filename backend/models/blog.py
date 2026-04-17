from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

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
