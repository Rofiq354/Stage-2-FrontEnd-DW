import { useState } from "react";
import { Button } from "./Button";

type TodoItemProps = {
  dataName: string;
  eventDelete: () => void;
};

export const TodoItem = ({ dataName, eventDelete }: TodoItemProps) => {
  const [isComplete, setIsComplete] = useState("");
  return (
    <li className={`todo-item ${isComplete}`}>
      <span className="todo-text">{dataName}</span>
      <div className="button-group">
        <Button btnText="Delete" btnColor="delete" evenOnClick={eventDelete} />
        <Button
          btnText={isComplete === "completed" ? "Incomplete" : "Complete"}
          btnColor="complete"
          evenOnClick={() => {
            setIsComplete(isComplete === "completed" ? "" : "completed");
          }}
        />
        {/* {isComplete === "completed" ? (
          <Button
            btnText="Incomplete"
            btnColor="complete"
            evenOnClick={() => {
              setIsComplete("");
            }}
          />
        ) : (
          <Button
            btnText="Complete"
            btnColor="complete"
            evenOnClick={() => {
              setIsComplete("completed");
            }}
          />
        )} */}
      </div>
    </li>
  );
};
