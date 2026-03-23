const Avatar = ({ name, avatar, size = "w-10 h-10" }) => {
  const initials =
    avatar ||
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <div
      className={`${size} rounded-full bg-linear-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-semibold`}
    >
      {initials}
    </div>
  );
};

export default Avatar;