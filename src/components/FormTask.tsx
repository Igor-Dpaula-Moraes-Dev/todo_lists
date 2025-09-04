import { useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";

type FormProps = {
  valorDigitado: (valor: string) => void;
};

export const FormTask = ({ valorDigitado }: FormProps) => {
  const [inputForm, setInputForm] = useState("");

  const handleOnSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!inputForm) return;
    valorDigitado(inputForm);
    setInputForm("");
  };

  return (
    <form onSubmit={handleOnSubmit}>
      <div className="w-full mt-6 flex gap-4 justify-center text-black font-semibold">
        <Input
          className="bg-pink-200 w-134 text-pink-950 py-2 px-4 rounded-md"
          type="text"
          placeholder="Crie uma Tarefa"
          value={inputForm}
          onChange={(event) => setInputForm(event.target.value)}
        />
        <Button
          type="submit"
          name="Adicionar Tarefa"
          className="bg-pink-500 text-white rounded-md py-2 px-4 w-auto"
        />
      </div>
    </form>
  );
};
