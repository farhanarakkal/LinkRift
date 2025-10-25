import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Edit, Trash2 } from "lucide-react";
import type { Link } from "@shared/schema";

interface LinkCardProps {
  link: Link;
  onEdit?: (link: Link) => void;
  onDelete?: (linkId: string) => void;
  isAdminView?: boolean;
}

export function LinkCard({ link, onEdit, onDelete, isAdminView = false }: LinkCardProps) {
  return (
    <Card className="group overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1" data-testid={`card-link-${link._id}`}>
      <div className="relative">
        <div className="aspect-video w-full overflow-hidden bg-muted">
          <img
            src={link.imageUrl}
            alt={link.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = `https://via.placeholder.com/400x225/F2D04E/24221B?text=${encodeURIComponent(link.title)}`;
            }}
            data-testid={`img-link-${link._id}`}
          />
        </div>
        {isAdminView && (
          <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 bg-card/90 backdrop-blur-sm"
              onClick={() => onEdit?.(link)}
              data-testid={`button-edit-${link._id}`}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="destructive"
              className="h-8 w-8 bg-destructive/90 backdrop-blur-sm"
              onClick={() => onDelete?.(link._id)}
              data-testid={`button-delete-${link._id}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="mb-3">
          <Badge className="text-xs" data-testid={`badge-category-${link._id}`}>
            {link.category}
          </Badge>
        </div>
        
        <h3 className="text-lg font-medium text-foreground mb-2 line-clamp-2" data-testid={`text-title-${link._id}`}>
          {link.title}
        </h3>
        
        {link.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2" data-testid={`text-description-${link._id}`}>
            {link.description}
          </p>
        )}
        
        <Button
          variant="default"
          className="w-full"
          onClick={() => window.open(link.url, '_blank')}
          data-testid={`button-open-${link._id}`}
        >
          <ExternalLink className="h-4 w-4 mr-2" />
          Open Link
        </Button>
      </div>
    </Card>
  );
}
