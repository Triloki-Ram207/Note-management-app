export const avatar=(currentGp)=>{
     const [first, second = ""] = currentGp.groupName.split(" ");
  const avatarUrl = `https://api.dicebear.com/5.x/initials/svg?seed=${first} 
  ${second}&backgroundColor=${currentGp.color.replace("#", "")}`;
    return avatarUrl
} 