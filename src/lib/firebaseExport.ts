import { db } from './firebase';
import { collection, getDocs } from 'firebase/firestore';

export interface ExportData {
  exportDate: string;
  collectionName: string;
  documentCount: number;
  documents: Record<string, any>[];
}

export async function exportDocumentsCollection(collectionName: string): Promise<ExportData> {
  try {
    const collectionRef = collection(db, collectionName);
    const querySnapshot = await getDocs(collectionRef);
    
    const documents = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    return {
      exportDate: new Date().toISOString(),
      collectionName,
      documentCount: documents.length,
      documents,
    };
  } catch (error) {
    console.error(`Error exporting collection ${collectionName}:`, error);
    throw new Error(`Failed to export collection: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export function downloadJSON(data: ExportData): void {
  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${data.collectionName}_${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
