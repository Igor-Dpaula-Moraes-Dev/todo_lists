import { TrashIcon } from "@/assets/icons/TrashIcon";
import { IconWapper } from "./IconWrapper";
import { EditIcon } from "@/assets/EditIcon";
import { TaskDataType } from "@/types/taskDataType";

interface ListaProps {
  lista : TaskDataType
  onRemove:(id:number)=> void;
  // onEdit :(id:number, newName: string) => void;
  onOpenModal :(task: TaskDataType) => void;
}

export const SectionTask = ({lista,onRemove,onEdit,onOpenModal} : ListaProps) => {

  return (
    <section className="rounded-3xl mt-1 flex flex-col w-full">
     
        <div  className="border-4 border-pink-500 rounded-3xl mt-1 p-1 flex justify-between items-center">
          <p className="text-nowrap text-black ml-2  font-bold ">
            {lista.task_name}
          </p>
          <span className="flex gap-4 mr-2 p-1">
            <IconWapper 
              className="size-8 " 
              IconComponent={TrashIcon} 
              onClick={()=> onRemove(lista.id)}
            />
            <IconWapper 
              IconComponent={EditIcon} 
              className="size-8" 
              // onClick={() => {
              //   const newName = prompt('Digite o novo nome da tarefa:',lista.task_name);
              //   if(newName !== null && newName.trim()!=='' && newName.trim() !== lista.task_name){
              //     onEdit(lista.id, newName.trim());
              //   }
              // }}
              onClick={() => onOpenModal(lista)}
              />
          </span>
        </div>
    </section> 
  );
};
