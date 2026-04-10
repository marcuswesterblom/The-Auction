
// Countdown utility for auctions
export const countdown = (endTime: string, onTick: (timeLeft: string) => void) => {
        
        const end = new Date(endTime).getTime();

            const interval = setInterval(() => {
            const now = Date.now();
            const diff = end - now;

            if (diff <= 0) {
                clearInterval(interval);
                onTick("Auction ended");
                return;
            }
            
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            onTick(`${days}d ${hours}h ${minutes}m ${seconds}s`);
        }, 1000);  
        return interval;
    };