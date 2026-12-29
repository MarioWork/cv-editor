type Props = {
  title: string;
};

function SideHeading({ title }: Props) {
  return (
    <>
      <h2 className="cv-side__title">{title}</h2>
      <div className="cv-side__rule" />
    </>
  );
}

export default SideHeading;
