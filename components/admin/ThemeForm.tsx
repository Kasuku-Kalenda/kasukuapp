"use client";
import React from 'react';
import { useForm } from 'react-hook-form';
import { themeFormSchema, ThemeFormData } from '../../schemas/admin';
import { adminApi } from '../../services/adminApi';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Label } from '../ui/Label';

interface ThemeFormProps {
  mode: "create"|"edit";
  initialData?: any;
  onSave: () => void;
}

const zodResolver = (schema: any) => async (data: any) => {
  try {
    await schema.parseAsync(data);
    return { values: data, errors: {} };
  } catch (error: any) {
    return {
      values: {},
      errors: error.formErrors.fieldErrors,
    };
  }
};

export function ThemeForm({ mode, initialData, onSave }: ThemeFormProps){
  const { register, handleSubmit, formState: { errors } } = useForm<ThemeFormData>({
    resolver: zodResolver(themeFormSchema),
    defaultValues: initialData || { name: "", slug: "" }
  });

  async function onSubmit(values: ThemeFormData){
    try {
        if (mode === 'create') {
            await adminApi.createTheme(values);
        } else {
            await adminApi.updateTheme(initialData.id, values);
        }
        onSave();
    } catch (error) {
        console.error("Erreur lors de l’enregistrement", error);
        alert("Erreur lors de l’enregistrement");
    }
  }

  return (
    <div className="container py-6 max-w-xl">
      <h1 className="text-xl font-semibold mb-4">{mode === 'create' ? 'Créer un thème' : 'Éditer un thème'}</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-card p-6 rounded-2xl border">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" {...register('name')} />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" {...register('slug')} />
          {errors.slug && <p className="text-sm text-red-500">{errors.slug.message}</p>}
        </div>
        <div className="flex items-center gap-3 pt-2">
          <Button type="submit">Enregistrer</Button>
        </div>
      </form>
    </div>
  );
}