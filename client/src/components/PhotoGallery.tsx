import { useForm } from '@/contexts/FormContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Trash2 } from 'lucide-react';
import { useRef } from 'react';

export default function PhotoGallery() {
  const { formData, addPhoto, removePhoto } = useForm();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (e) => {
            if (e.target?.result) {
              addPhoto(e.target.result as string);
            }
          };
          reader.readAsDataURL(file);
        }
      });
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Fotos da Propriedade</CardTitle>
        <CardDescription>
          Adicione fotos da propriedade para documentar o estado atual
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        <Button
          onClick={() => fileInputRef.current?.click()}
          variant="outline"
          className="w-full gap-2"
        >
          <Upload className="w-4 h-4" />
          Adicionar Fotos
        </Button>

        {formData.photos.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-gray-700">
              {formData.photos.length} foto(s) adicionada(s)
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {formData.photos.map((photo, index) => (
                <div key={index} className="relative group">
                  <img
                    src={photo}
                    alt={`Foto ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <Button
                    onClick={() => removePhoto(index)}
                    variant="destructive"
                    size="sm"
                    className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <p className="text-xs text-gray-600 mt-1 text-center">Foto {index + 1}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {formData.photos.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">Nenhuma foto adicionada ainda</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
