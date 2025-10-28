export interface ApiEndpoints {
  auth: {
    login: string;
    // refresh: string;
    // logout: string;
    // checkRole: string;
    // rolesFromToken:string;
  };
  users: {
    me: string;   
  };
}