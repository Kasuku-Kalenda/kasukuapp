"use client";
import React from 'react';
import { useForm } from 'react-hook-form';
import { featuredFormSchema, FeaturedFormData } from '../../schemas/admin';
import { adminApi } from '../../services/adminApi';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Label } from '../ui/Label';
import { Textarea } from '../ui/Textarea';

interface FeaturedFormProps {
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

export function FeaturedForm({ mode, initialData, onSave }: FeaturedFormProps){
  const form = useForm<FeaturedFormData>({
    resolver: zodResolver(featuredFormSchema),
    defaultValues: initialData ? {
        ...initialData
    } : { 
        title: "",
        subtitle: "",
        imageUrl: "",
        eventId: "",
        ctaLabel: "",
        ctaTo: "",
        active: true,
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString().split('T')[0],
        order: 0,
    }
  });

  async function onSubmit(values: FeaturedFormData){
    try {
        if (mode === 'create') {
            await adminApi.createFeatured(values);
        } else {
            await adminApi.updateFeatured(initialData.id, values);
        }
        onSave();
    } catch (error) {
        console.error("Erreur lors de l’enregistrement", error);
        alert("Erreur lors de l’enregistrement");
    }
  }

  return (
    <div className="container py-6 max-w-2xl">
      <h1 className="text-xl font-semibold mb-4">{mode === 'create' ? 'Créer un élément "À la une"' : 'Éditer un élément "À la une"'}</h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        
        <Input placeholder="Titre" {...form.register('title')} />
        {form.formState.errors.title && <p className="text-sm text-red-500">{form.formState.errors.title.message}</p>}
        
        <Textarea placeholder="Sous-titre" {...form.register('subtitle')} />
        {form.formState.errors.subtitle && <p className="text-sm text-red-500">{form.formState.errors.subtitle.message}</p>}
        
        <Input placeholder="URL de l'image" {...form.register('imageUrl')} />
        {form.formState.errors.imageUrl && <p className="text-sm text-red-500">{form.formState.errors.imageUrl.message}</p>}

        <div className="grid grid-cols-2 gap-4">
            <div>
                <Label>ID de l'événement</Label>
                <Input {...form.register('eventId')} />
                {form.formState.errors.eventId && <p className="text-sm text-red-500">{form.formState.errors.eventId.message}</p>}
            </div>
             <div>
                <Label>Slug du module (ctaTo)</Label>
                <Input {...form.register('ctaTo')} />
                {form.formState.errors.ctaTo && <p className="text-sm text-red-500">{form.formState.errors.ctaTo.message}</p>}
            </div>
        </div>
        
        <div>
            <Label>Label du CTA</Label>
            <Input {...form.register('ctaLabel')} />
            {form.formState.errors.ctaLabel && <p className="text-sm text-red-500">{form.formState.errors.ctaLabel.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
             <div>
                <Label>Date de début</Label>
                <Input type="date" {...form.register('startDate')} />
                {form.formState.errors.startDate && <p className="text-sm text-red-500">{form.formState.errors.startDate.message}</p>}
            </div>
             <div>
                <Label>Date de fin</Label>
                <Input type="date" {...form.register('endDate')} />
                {form.formState.errors.endDate && <p className="text-sm text-red-500">{form.formState.errors.endDate.message}</p>}
            </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <div>
                <Label>Ordre</Label>
                <Input type="number" {...form.register('order')} />
            </div>
            <div className="flex items-center gap-2 pt-5">
                <input type="checkbox" id="active" {...form.register('active')} className="h-4 w-4" />
                <Label htmlFor="active">Actif</Label>
            </div>
        </div>
        

        <div className="flex items-center gap-3 pt-4">
          <Button type="submit">Enregistrer</Button>
        </div>
      </form>
    </div>
  );
}