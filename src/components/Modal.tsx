import { TaskDataType } from "@/types/taskDataType";
import { useState } from "react";

interface ModalProps {
    task : TaskDataType | null ;
    isOpen : boolean;
    onClose : () => void;
    onSave : (id: number, newName :string) => void;

}

export const Modal = ({task, isOpen, onClose , onSave}: ModalProps) => {
    if (!isOpen || !task){
        return null;
    }
const [taskName,setTaskName] = useState(task.task_name);

const handleSave = () =>{
    if(taskName.trim()!== ''){
        onSave(task.id, taskName.trim());
    }
}
return(
     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Editar Tarefa</h2>
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          className="w-full border p-2 mb-4 rounded text-black"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded text-black font-semibold"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-pink-500 rounded text-white font-semibold"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );

};
