<!--
Sync Impact Report
Version change: unknown → 1.0.0
Modified principles: placeholder template → static web minimum requirements
Added sections: Additional Constraints, Development Workflow
Removed sections: none
Templates requiring updates: ⚠ pending (check plan/spec/tasks templates for static site alignment)
Follow-up TODOs: none
-->

# podsite Constitution

## Core Principles

### I. Static Delivery

All site content and user-facing pages MUST be built as static artifacts before deployment. No runtime server rendering or application backend is required for core page delivery. The site MUST be served from a static host or CDN with versioned build outputs.

### II. Minimal Client-side Behavior

The site MUST work with core content rendered without JavaScript. Client-side scripts are allowed only for progressive enhancement, optional interactivity, or external integrations. Critical page content MUST remain accessible in the static build.

### III. Performance-first by Default

Every page MUST be optimized for fast static delivery: use compressed assets, efficient caching, and minimized CSS/JS. Images and media MUST be sized appropriately, and build output SHOULD avoid unnecessary runtime bundles.

### IV. Accessibility and Usability

Static pages MUST follow basic accessibility principles: semantic markup, keyboard navigability, and readable structure. The site MUST be usable on modern desktop and mobile browsers without relying on nonstandard features.

### V. Reproducible Build & Deployment

The build process MUST be deterministic and tracked by lockfiles. Builds MUST be validated locally or in CI before deployment. Deployment flows MUST target static hosting platforms or storage-backed CDN endpoints.

## Additional Constraints

Technology choices MUST support a static web workflow. Any framework or generator used MUST produce prebuilt HTML/CSS/JS outputs rather than requiring a persistent server runtime. External services may only be consumed as client-side requests or prebuilt integrations.

## Development Workflow

Changes MUST be validated by a complete local or CI build. Pull requests MUST include a static build check and, where available, a preview or deployment validation step. Content updates and site configuration changes MUST be reviewed together to ensure static compatibility.

## Governance

This constitution defines the governing rules for static site decisions in `podsite`. Amendments MUST be proposed by PR and documented with the change rationale. Major changes to delivery or deployment rules MUST be approved before merge.

Compliance reviews MUST verify that changes preserve static build behavior, do not introduce runtime-only dependencies, and uphold performance and accessibility expectations.

**Version**: 1.0.0 | **Ratified**: 2026-05-05 | **Last Amended**: 2026-05-05
