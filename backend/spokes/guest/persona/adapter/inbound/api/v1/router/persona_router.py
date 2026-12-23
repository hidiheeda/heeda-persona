from fastapi import APIRouter

from ..schema.persona_schema import PersonaRequest, PersonaResponse
from ......use_cases.interactors.persona_service import PersonaService

router = APIRouter()


@router.post("/persona", response_model=PersonaResponse)
def create_persona(data: PersonaRequest):
    return PersonaService.create_persona(data.content)
