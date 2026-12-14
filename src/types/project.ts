export interface MainProjectItem {
  id: number;
  number: string;
  name: string;
  link: string;
  date: string;
  imgUrl?: string;
}

export interface ProjectItem {
  id: number;
  brand: string;
  name: string;
  link: string;
  cbt: string;
  skill: string;
  imgUrl: string;
  date: string;
}

export interface SidebarMenuItem {
  id: string;
  link: string;
  menu: string;
  img: string;
}
