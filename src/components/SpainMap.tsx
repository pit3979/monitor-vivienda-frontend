"use client";

import React, { useState } from 'react';
import { useTranslation } from '@/context/language-context';

// Datos de provincias simplificados para el mapa
const PROVINCES = [
  { id: 'madrid', name: 'Madrid', level: 'high', x: 235, y: 195 },
  { id: 'barcelona', name: 'Barcelona', level: 'high', x: 420, y: 140 },
  { id: 'valencia', name: 'Valencia', level: 'medium', x: 360, y: 240 },
  { id: 'sevilla', name: 'Sevilla', level: 'medium', x: 140, y: 340 },
  { id: 'malaga', name: 'Málaga', level: 'medium', x: 190, y: 370 },
  { id: 'bilbao', name: 'Bizkaia', level: 'medium', x: 255, y: 40 },
  { id: 'coruna', name: 'A Coruña', level: 'low', x: 45, y: 50 },
  { id: 'zaragoza', name: 'Zaragoza', level: 'medium', x: 335, y: 125 },
  { id: 'alicante', name: 'Alicante', level: 'medium', x: 355, y: 285 },
  { id: 'murcia', name: 'Murcia', level: 'medium', x: 315, y: 315 },
  { id: 'baleares', name: 'Baleares', level: 'low', x: 440, y: 235 },
  { id: 'valladolid', name: 'Valladolid', level: 'low', x: 170, y: 135 },
  { id: 'asturias', name: 'Asturias', level: 'low', x: 140, y: 35 },
];

export function SpainMap() {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState<string | null>(null);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'high': return '#1B52B3'; // Azul Principal
      case 'medium': return '#60A5FA'; // Azul Medio
      case 'low': return '#BFDBFE'; // Azul Claro
      default: return '#E2E8F0';
    }
  };

  return (
    <div className="w-full bg-white rounded-xl border border-border shadow-sm p-6">
      <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
        <div>
          <h3 className="text-xl font-bold text-primary">{t('map_title')}</h3>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            {t('dashboard_alert_text')}
          </p>
        </div>
        
        <div className="flex gap-4 text-[10px] font-bold uppercase text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-[#1B52B3]" />
            <span>{t('map_legend_high')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-[#60A5FA]" />
            <span>{t('map_legend_medium')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-[#BFDBFE]" />
            <span>{t('map_legend_low')}</span>
          </div>
        </div>
      </div>

      <div className="relative w-full bg-slate-50 rounded-lg flex items-center justify-center p-4 min-h-[300px] md:min-h-[450px]">
        <svg 
          viewBox="0 0 500 420" 
          className="w-full h-auto max-w-[600px]"
        >
          {/* Silueta de la Península Ibérica Simplificada - Gris Sólido */}
          <path 
            d="M50 80 L200 40 L300 30 L400 60 L460 140 L440 250 L380 340 L300 380 L150 390 L80 340 L40 200 L50 80 Z" 
            fill="#F1F5F9" 
            stroke="#CBD5E1" 
            strokeWidth="2"
          />
          
          {/* Nodos de Demanda Habitacional */}
          {PROVINCES.map((p) => (
            <g 
              key={p.id} 
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-default"
            >
              {/* Círculo de impacto */}
              <circle 
                cx={p.x} 
                cy={p.y} 
                r={hovered === p.id ? 14 : 10} 
                fill={getLevelColor(p.level)}
                className="transition-all duration-200"
              />
              
              {/* Etiqueta de provincia */}
              <text 
                x={p.x} 
                y={p.y + 24} 
                textAnchor="middle"
                className={`text-[11px] font-bold fill-slate-700 pointer-events-none select-none transition-opacity duration-200 ${hovered === p.id ? 'opacity-100' : 'opacity-60'}`}
              >
                {p.name}
              </text>
            </g>
          ))}
          
          {/* Islas Baleares */}
          <rect x="420" y="210" width="40" height="25" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}
