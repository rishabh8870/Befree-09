export interface Event {
  id: string;
  title: string;
  description: string;
  link: string;
  image: string;
  date: string;
  location: string;
}

export interface Meetup {
  id: string;
  title: string;
  description: string;
  link: string;
  image: string;
  date: string;
  location: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Statistic {
  id: string;
  value: string;
  label: string;
}