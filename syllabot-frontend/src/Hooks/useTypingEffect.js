import { useState, useEffect, useRef } from "react";

const useTypingEffect = (text = "", speed = 30) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const indexRef = useRef(-1);

  const startTyping = (newText) => {
    if (!newText) return;

    setDisplayedText("");
    setIsTyping(true);
    indexRef.current = -1;

    const typeChar = () => {
      indexRef.current++;
      setDisplayedText((prev) => prev + newText.charAt(indexRef.current));

      if (indexRef.current < newText.length - 1) {
        setTimeout(typeChar, speed);
      } else {
        setIsTyping(false);
      }
    };

    typeChar();
  };

  const showText = (newText) => {
    setDisplayedText(newText);
  }

  useEffect(() => {
    const handleClick = () => {
      if (isTyping) {
        setDisplayedText(text);
        setIsTyping(false);
      }
    };
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [isTyping, text]);

  return { displayedText, isTyping, startTyping, showText };
};

export default useTypingEffect;
