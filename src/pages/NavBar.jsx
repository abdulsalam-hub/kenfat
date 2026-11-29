import Nav from "../component/Nav";
import MobileNav from "../component/MobileNav";

const NavBar = ({
  setActiveTab,
  activeTab,
  setIsTourModalOpen,
  setIsApplyModalOpen,
  setIsMobileMenuOpen,
  isMobileMenuOpen,
  setIsPortalModalOpen,
  setTrack,
}) => {
  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <Nav
        setActiveTab={setActiveTab}
        activeTab={activeTab}
        setIsTourModalOpen={setIsTourModalOpen}
        setIsApplyModalOpen={setIsApplyModalOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsPortalModalOpen={setIsPortalModalOpen}
        setTrack={setTrack}
      />
      <MobileNav
        setActiveTab={setActiveTab}
        activeTab={activeTab}
        setIsPortalModalOpen={setIsPortalModalOpen}
        setIsTourModalOpen={setIsTourModalOpen}
        setIsApplyModalOpen={setIsApplyModalOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        setTrack={setTrack}
      />
    </div>
  );
};

export default NavBar;
