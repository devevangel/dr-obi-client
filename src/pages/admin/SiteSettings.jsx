import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  Input,
  Select,
  Modal,
  LoadingSpinner,
} from "../../components/common";
import { toast } from "react-hot-toast";
import { siteSettings } from "../../data/mockData";

const SiteSettings = () => {
  const [settings, setSettings] = useState(siteSettings);

  const [showSocialModal, setShowSocialModal] = useState(false);
  const [showSEOModal, setShowSEOModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);

  const handleSaveSettings = () => {
    // Simulate saving settings (in real app, this would make an API call)
    console.log("Saving settings:", settings);
    toast.success("Settings saved successfully");
  };

  const handleSocialMediaChange = (platform, value) => {
    setSettings({
      ...settings,
      socialMedia: {
        ...settings.socialMedia,
        [platform]: value,
      },
    });
  };

  const handleSEOChange = (field, value) => {
    setSettings({
      ...settings,
      seoSettings: {
        ...settings.seoSettings,
        [field]: value,
      },
    });
  };

  const handleNotificationChange = (field, value) => {
    setSettings({
      ...settings,
      notificationSettings: {
        ...settings.notificationSettings,
        [field]: value,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold border-2 border-black p-2">
          Site Settings
        </h1>
        <Button onClick={handleSaveSettings} variant="primary">
          Save All Settings
        </Button>
      </div>

      {/* Basic Information */}
      <Card>
        <h2 className="text-lg font-semibold mb-4 border-b-2 border-black pb-2">
          Basic Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Site Name</label>
            <Input
              value={settings.siteName}
              onChange={(e) =>
                setSettings({ ...settings, siteName: e.target.value })
              }
              placeholder="Enter site name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Contact Email
            </label>
            <Input
              type="email"
              value={settings.contactEmail}
              onChange={(e) =>
                setSettings({ ...settings, contactEmail: e.target.value })
              }
              placeholder="Enter contact email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Contact Phone
            </label>
            <Input
              value={settings.contactPhone}
              onChange={(e) =>
                setSettings({ ...settings, contactPhone: e.target.value })
              }
              placeholder="Enter contact phone"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Office Hours
            </label>
            <Input
              value={settings.officeHours}
              onChange={(e) =>
                setSettings({ ...settings, officeHours: e.target.value })
              }
              placeholder="Enter office hours"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">
              Site Description
            </label>
            <textarea
              className="w-full p-2 border-2 border-black rounded"
              rows="3"
              value={settings.siteDescription}
              onChange={(e) =>
                setSettings({ ...settings, siteDescription: e.target.value })
              }
              placeholder="Enter site description"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">
              Office Address
            </label>
            <textarea
              className="w-full p-2 border-2 border-black rounded"
              rows="2"
              value={settings.officeAddress}
              onChange={(e) =>
                setSettings({ ...settings, officeAddress: e.target.value })
              }
              placeholder="Enter office address"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">
              Emergency Contact
            </label>
            <Input
              value={settings.emergencyContact}
              onChange={(e) =>
                setSettings({ ...settings, emergencyContact: e.target.value })
              }
              placeholder="Enter emergency contact information"
            />
          </div>
        </div>
      </Card>

      {/* Social Media */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold border-b-2 border-black pb-2">
            Social Media Links
          </h2>
          <Button onClick={() => setShowSocialModal(true)} variant="outline">
            Edit Social Media
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 border-2 border-black">
            <p className="font-medium">Facebook</p>
            <p className="text-sm text-gray-600 truncate">
              {settings.socialMedia.facebook || "Not set"}
            </p>
          </div>
          <div className="text-center p-3 border-2 border-black">
            <p className="font-medium">Twitter</p>
            <p className="text-sm text-gray-600 truncate">
              {settings.socialMedia.twitter || "Not set"}
            </p>
          </div>
          <div className="text-center p-3 border-2 border-black">
            <p className="font-medium">LinkedIn</p>
            <p className="text-sm text-gray-600 truncate">
              {settings.socialMedia.linkedin || "Not set"}
            </p>
          </div>
          <div className="text-center p-3 border-2 border-black">
            <p className="font-medium">Instagram</p>
            <p className="text-sm text-gray-600 truncate">
              {settings.socialMedia.instagram || "Not set"}
            </p>
          </div>
        </div>
      </Card>

      {/* SEO Settings */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold border-b-2 border-black pb-2">
            SEO Settings
          </h2>
          <Button onClick={() => setShowSEOModal(true)} variant="outline">
            Edit SEO Settings
          </Button>
        </div>
        <div className="space-y-2">
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Meta Title
            </label>
            <p className="text-sm truncate">{settings.seoSettings.metaTitle}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Meta Description
            </label>
            <p className="text-sm truncate">
              {settings.seoSettings.metaDescription}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Keywords
            </label>
            <p className="text-sm truncate">{settings.seoSettings.keywords}</p>
          </div>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold border-b-2 border-black pb-2">
            Notification Settings
          </h2>
          <Button
            onClick={() => setShowNotificationModal(true)}
            variant="outline"
          >
            Edit Notifications
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-3 border-2 border-black">
            <span>Email Notifications</span>
            <span
              className={`px-2 py-1 text-xs rounded ${
                settings.notificationSettings.emailNotifications
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {settings.notificationSettings.emailNotifications
                ? "Enabled"
                : "Disabled"}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-black">
            <span>SMS Notifications</span>
            <span
              className={`px-2 py-1 text-xs rounded ${
                settings.notificationSettings.smsNotifications
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {settings.notificationSettings.smsNotifications
                ? "Enabled"
                : "Disabled"}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-black">
            <span>Appointment Reminders</span>
            <span
              className={`px-2 py-1 text-xs rounded ${
                settings.notificationSettings.appointmentReminders
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {settings.notificationSettings.appointmentReminders
                ? "Enabled"
                : "Disabled"}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-black">
            <span>New Booking Alerts</span>
            <span
              className={`px-2 py-1 text-xs rounded ${
                settings.notificationSettings.newBookingAlerts
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {settings.notificationSettings.newBookingAlerts
                ? "Enabled"
                : "Disabled"}
            </span>
          </div>
        </div>
      </Card>

      {/* Social Media Modal */}
      <Modal
        isOpen={showSocialModal}
        onClose={() => setShowSocialModal(false)}
        title="Edit Social Media Links"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Facebook URL
            </label>
            <Input
              value={settings.socialMedia.facebook}
              onChange={(e) =>
                handleSocialMediaChange("facebook", e.target.value)
              }
              placeholder="https://facebook.com/yourpage"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Twitter URL
            </label>
            <Input
              value={settings.socialMedia.twitter}
              onChange={(e) =>
                handleSocialMediaChange("twitter", e.target.value)
              }
              placeholder="https://twitter.com/yourhandle"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              LinkedIn URL
            </label>
            <Input
              value={settings.socialMedia.linkedin}
              onChange={(e) =>
                handleSocialMediaChange("linkedin", e.target.value)
              }
              placeholder="https://linkedin.com/in/yourprofile"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Instagram URL
            </label>
            <Input
              value={settings.socialMedia.instagram}
              onChange={(e) =>
                handleSocialMediaChange("instagram", e.target.value)
              }
              placeholder="https://instagram.com/yourhandle"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={() => setShowSocialModal(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={() => setShowSocialModal(false)} variant="primary">
              Save
            </Button>
          </div>
        </div>
      </Modal>

      {/* SEO Modal */}
      <Modal
        isOpen={showSEOModal}
        onClose={() => setShowSEOModal(false)}
        title="Edit SEO Settings"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Meta Title</label>
            <Input
              value={settings.seoSettings.metaTitle}
              onChange={(e) => handleSEOChange("metaTitle", e.target.value)}
              placeholder="Enter meta title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Meta Description
            </label>
            <textarea
              className="w-full p-2 border-2 border-black rounded"
              rows="3"
              value={settings.seoSettings.metaDescription}
              onChange={(e) =>
                handleSEOChange("metaDescription", e.target.value)
              }
              placeholder="Enter meta description"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Keywords</label>
            <Input
              value={settings.seoSettings.keywords}
              onChange={(e) => handleSEOChange("keywords", e.target.value)}
              placeholder="Enter keywords separated by commas"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={() => setShowSEOModal(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={() => setShowSEOModal(false)} variant="primary">
              Save
            </Button>
          </div>
        </div>
      </Modal>

      {/* Notification Modal */}
      <Modal
        isOpen={showNotificationModal}
        onClose={() => setShowNotificationModal(false)}
        title="Edit Notification Settings"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Email Notifications</label>
            <input
              type="checkbox"
              checked={settings.notificationSettings.emailNotifications}
              onChange={(e) =>
                handleNotificationChange("emailNotifications", e.target.checked)
              }
              className="w-4 h-4"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">SMS Notifications</label>
            <input
              type="checkbox"
              checked={settings.notificationSettings.smsNotifications}
              onChange={(e) =>
                handleNotificationChange("smsNotifications", e.target.checked)
              }
              className="w-4 h-4"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Appointment Reminders</label>
            <input
              type="checkbox"
              checked={settings.notificationSettings.appointmentReminders}
              onChange={(e) =>
                handleNotificationChange(
                  "appointmentReminders",
                  e.target.checked
                )
              }
              className="w-4 h-4"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">New Booking Alerts</label>
            <input
              type="checkbox"
              checked={settings.notificationSettings.newBookingAlerts}
              onChange={(e) =>
                handleNotificationChange("newBookingAlerts", e.target.checked)
              }
              className="w-4 h-4"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              onClick={() => setShowNotificationModal(false)}
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              onClick={() => setShowNotificationModal(false)}
              variant="primary"
            >
              Save
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SiteSettings;
