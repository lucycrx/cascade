import { useContext } from 'react';
import { UserContext } from '../App';

export function useCurrentUser() {
  return useContext(UserContext);
}
