from pydantic import BaseModel


class ProjectInput(BaseModel):
    project_name: str
    description: str


class QuestionsResponse(BaseModel):
    questions: list[str]


class AnswerItem(BaseModel):
    question: str
    answer: str


class DocsInput(BaseModel):
    idea: str
    answers: list[AnswerItem]


class DocsResponse(BaseModel):
    markdown: str
