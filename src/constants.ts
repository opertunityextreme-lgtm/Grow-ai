import { AncestorNode } from './types';

export const MOCK_ANCESTORS: AncestorNode[] = [
  {
    id: '1',
    name: 'Samuel Rounsaville',
    role: 'Primary Origin',
    year: '1842 - 1912',
    children: [
      {
        id: '2',
        name: 'Thomas Rounsaville',
        role: 'Legacy Expansion',
        year: '1875 - 1950',
        children: [
          { id: '3', name: 'Michael Rounsaville', role: 'Technical Pioneer', year: '1910 - 1985' },
          { id: '4', name: 'Sarah Rounsaville', role: 'Civic Leader', year: '1912 - 1998' },
        ]
      },
      {
        id: '5',
        name: 'Elizabeth Rounsaville',
        role: 'Cultural Preservation',
        year: '1878 - 1962',
      }
    ]
  }
];
