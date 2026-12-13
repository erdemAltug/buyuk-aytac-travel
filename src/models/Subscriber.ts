import mongoose, { Schema, Document } from 'mongoose';

export const SUBSCRIBER_INTERESTS = ['daily', 'overnight', 'international'] as const;
export type SubscriberInterest = (typeof SUBSCRIBER_INTERESTS)[number];

/**
 * "Yeni turları kaçırma" e-posta listesi.
 * Çift onaylı: kayıt "pending" başlar, e-postadaki bağlantıyla "active" olur.
 * consent* alanları İYS'ye rıza bildirimi için saklanır (tarih, kaynak, IP, metin).
 */
export interface ISubscriber extends Document {
  email: string;
  status: 'pending' | 'active' | 'unsubscribed';
  interests: SubscriberInterest[];
  token: string;
  source?: string;
  consentText: string;
  consentAt: Date;
  consentIp?: string;
  confirmedAt?: Date;
  unsubscribedAt?: Date;
  confirmationSentAt?: Date;
  lastDigestAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const SubscriberSchema = new Schema<ISubscriber>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    status: { type: String, enum: ['pending', 'active', 'unsubscribed'], default: 'pending', index: true },
    interests: { type: [String], enum: SUBSCRIBER_INTERESTS, default: [] },
    token: { type: String, required: true, unique: true },
    source: { type: String },
    consentText: { type: String, required: true },
    consentAt: { type: Date, required: true },
    consentIp: { type: String },
    confirmedAt: { type: Date },
    unsubscribedAt: { type: Date },
    confirmationSentAt: { type: Date },
    lastDigestAt: { type: Date },
  },
  { timestamps: true }
);

const Subscriber =
  (mongoose.models.Subscriber as mongoose.Model<ISubscriber>) ||
  mongoose.model<ISubscriber>('Subscriber', SubscriberSchema);

export default Subscriber;
