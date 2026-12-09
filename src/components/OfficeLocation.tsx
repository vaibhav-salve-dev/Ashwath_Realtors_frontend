import { ArrowUpRight, MapPin } from 'lucide-react';

const officeAddress = 'Estonia Building, Office no 202, Opp Verandha Hotel, Near Kotak Mahindra Bank, Vakil Nagar, Erandwane, Pune 411004';
const mapEmbedUrl = 'https://www.google.com/maps?q=Ashwath+Realtors,+Estonia+Building,+Office+no+202,+Opp+Verandha+Hotel,+Near+Kotak+Mahindra+Bank,+Vakil+Nagar,+Erandwane,+Pune+411004&output=embed';
const mapLink = 'https://maps.app.goo.gl/CSn47o1pUEfj5KFTA?g_st=ic';

const OfficeLocation = () => (
  <section className="bg-white border-y border-slate-200 py-16 sm:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#A77D36] mb-3">
            <span className="inline-block w-7 h-px bg-[#C5A059] align-middle mr-2" />
            Find our office
          </p>
          <h2 className="text-3xl sm:text-4xl font-normal font-serif text-slate-900">
            Visit Ashwath Realtors
          </h2>
        </div>
        <a
          href={mapLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 hover:text-[#A77D36] transition-colors"
        >
          Open in Google Maps
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="grid lg:grid-cols-12 border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
        <div className="lg:col-span-8 min-h-[300px] sm:min-h-[380px] lg:min-h-[440px]">
          <iframe
            title="Ashwath Realtors office location in Erandwane, Pune"
            src={mapEmbedUrl}
            className="w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="lg:col-span-4 flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <div className="flex items-center justify-center w-11 h-11 rounded-full bg-[#C5A059]/15 text-[#9A702D] mb-5">
            <MapPin className="h-5 w-5" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A77D36] mb-2">
            Pune Office
          </p>
          <h3 className="font-serif text-xl text-slate-900 mb-3">Ashwath Realtors</h3>
          <address className="not-italic text-sm text-slate-600 leading-7">
            {officeAddress}
          </address>
          <a
            href={mapLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-slate-900 hover:text-[#A77D36] transition-colors"
          >
            Get directions
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default OfficeLocation;