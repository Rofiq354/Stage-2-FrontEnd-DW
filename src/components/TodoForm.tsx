type TodoFormProps = {
  btnText: string;
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmitBtn: () => void;
};

export const TodoForm = ({
  btnText,
  handleInputChange,
  handleSubmitBtn,
}: TodoFormProps) => {
  return (
    <form className="todo-form">
      <input className="todo-input" onChange={handleInputChange} />
      <button type="button" className="todo-button" onClick={handleSubmitBtn}>
        {btnText}
      </button>
    </form>
  );
};
