"use client";

import { Cabeca } from "@/components/Cabeca";
import { IconWapper } from "@/components/IconWrapper";
import { IconCheck } from "@/assets/icons/IconCheck";
import { SectionTask } from "@/components/SectionTasks";
import { FormTask } from "@/components/FormTask";
import { useState } from "react";
import { taskData } from "@/data/tasks";
import { Logo } from "@/components/logo";
import { TaskDataType } from "@/types/taskDataType";
import { Modal } from "@/components/Modal";

export default function Home() {
  const [taskList, setTaskList] = useState<TaskDataType[]>(taskData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<TaskDataType | null > (null);

  const adicionadorDeTarefas = (tarefa: string) => {
    const newId = taskList.length > 0 ? Math.max(...taskList.map(task => task.id)) + 1 : 1;

    const newTask: TaskDataType = {
      id: newId,
      task_name: tarefa.trim(),
      status_completed: false,
    };
    setTaskList((prevTask) => [...prevTask, newTask]);
  };

  const removeTask = (taskId: number) =>{
    const updateListTask = taskList.filter((task)=> task.id !== taskId);
    setTaskList(updateListTask)
  }

  const editTask = (taskId:number, newNameTask:string) =>{
    const editTaskLIst = taskList.map((task)=>{
      if (task.id === taskId){

        return{...task,task_name: newNameTask};//retorna um novo objeto com o nome atualizado
      }
      return task;
    });
    setTaskList(editTaskLIst)
}
const openModal = (task :TaskDataType) => {
  setTaskToEdit(task);
  setIsModalOpen (true);
};

const closeModal = () => {
  setTaskToEdit(null);
  setIsModalOpen (false);
};
const handleSaveModal = (id:number, newName: string) =>{
  editTask(id,newName);
  closeModal();
}

  return (
    <div className="flex flex-col mt-10 items-center w-full h-screen ">
      <header className=" flex justify-center items-center gap-1.5">
        {/* <Logo
          src="/lista.jpeg"
          alt="logo"
          width={150}
          height={150}
          className="bg-none"
        /> */}
        <div className="bg-black h-28 w-180 flex gap-8 justify-center border-3 border-red-300 rounded-2xl p-6">
          <Cabeca />
          <IconWapper
            IconComponent={IconCheck}
            className="size-16  text-red-300"
          />
        </div>
      </header>
      <FormTask valorDigitado={adicionadorDeTarefas} />
      <main className="w-180  border-4 border-pink-200 rounded-2xl  flex flex-col mt-8 p-4">
        {taskList.map((task) => (
          <SectionTask 
            key={task.id} 
            lista={task} 
            onRemove={removeTask}
            // onEdit={editTask}
            onOpenModal={openModal}
            />
        ))}
      </main>
      <Modal
      key={taskToEdit?.id}
      task={taskToEdit}
      isOpen={isModalOpen}
      onClose={closeModal}
      onSave={handleSaveModal}
      />
    </div>
  );
}
