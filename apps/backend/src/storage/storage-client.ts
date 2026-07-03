export type StoredObject = {
  contentType: string;
  key: string;
  size: number;
};

export interface StorageClient {
  getSignedUrl(key: string): Promise<string>;
  putObject(key: string, body: Buffer, contentType: string): Promise<StoredObject>;
}
