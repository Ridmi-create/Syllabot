const QuestionItem = ({ question, index }) => {
  return (
    <div className="flex items-center gap-3 p-2 border-b">
      <span className="font-medium text-gray-700">Q{index+1} :</span>
      <p className="text-gray-800">{question.text}</p>
    </div>
  );
};

export default QuestionItem;
