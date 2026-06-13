export default ({ env }: { env: (key: string, defaultValue?: string) => string }) => {
  const uploadProvider = env('UPLOAD_PROVIDER', 'local')

  const localConfig = {
    provider: 'local',
    providerOptions: {
      sizeLimit: 100 * 1024 * 1024, // 100MB — для PDF отчётов
    },
  }

  // При UPLOAD_PROVIDER=aws-s3 переключается на S3/MinIO без изменения кода
  const s3Config = {
    provider: 'aws-s3',
    providerOptions: {
      accessKeyId: env('S3_ACCESS_KEY_ID'),
      secretAccessKey: env('S3_ACCESS_SECRET'),
      region: env('S3_REGION', 'us-east-1'),
      params: { Bucket: env('S3_BUCKET') },
      endpoint: env('S3_ENDPOINT', ''),
    },
    actionOptions: {
      upload: {},
      uploadStream: {},
      delete: {},
    },
  }

  return {
    upload: {
      config: uploadProvider === 'aws-s3' ? s3Config : localConfig,
    },
    'users-permissions': {
      config: {
        jwtSecret: env('JWT_SECRET'),
      },
    },
  }
}
