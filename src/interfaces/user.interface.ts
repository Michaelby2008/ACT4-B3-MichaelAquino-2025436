export interface ApiUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address?: {
    city: string;
  };
  company?: {
    name: string;
  };
}

export interface ProcessedUser {
  id: number;
  nombreCompleto: string;
  usuario: string;
  correo: string;
  empresa: string;
  ciudad: string;
}

export interface OutputPayload {
  meta: {
    apiOrigen: string;
    fechaConsulta: string;
    registrosObtenidos: number;
  };
  data: ProcessedUser[];
}