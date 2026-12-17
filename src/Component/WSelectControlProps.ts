export type WSelectControlProps = {
  title: string;
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
};
