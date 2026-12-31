import{w as x,a as l,S as c}from"./index-CReTmk16.js";const M={name:"texture-bit",vertex:{header:`

        struct TextureUniforms {
            uTextureMatrix:mat3x3<f32>,
        }

        @group(2) @binding(2) var<uniform> textureUniforms : TextureUniforms;
        `,main:`
            uv = (textureUniforms.uTextureMatrix * vec3(uv, 1.0)).xy;
        `},fragment:{header:`
            @group(2) @binding(0) var uTexture: texture_2d<f32>;
            @group(2) @binding(1) var uSampler: sampler;


        `,main:`
            outColor = textureSample(uTexture, uSampler, vUV);
        `}},h={name:"texture-bit",vertex:{header:`
            uniform mat3 uTextureMatrix;
        `,main:`
            uv = (uTextureMatrix * vec3(uv, 1.0)).xy;
        `},fragment:{header:`
        uniform sampler2D uTexture;


        `,main:`
            outColor = texture(uTexture, vUV);
        `}};function S(n,i){for(const r in n.attributes){const a=n.attributes[r],s=i[r];s?(a.format??(a.format=s.format),a.offset??(a.offset=s.offset),a.instance??(a.instance=s.instance)):a.format||x(`Attribute ${r} is not present in the shader, but is present in the geometry. Unable to infer attribute details.`)}b(n)}function b(n){const{buffers:i,attributes:r}=n,a={},s={};for(const o in i){const e=i[o];a[e.uid]=0,s[e.uid]=0}for(const o in r){const e=r[o];a[e.buffer.uid]+=l(e.format).stride}for(const o in r){const e=r[o];e.stride??(e.stride=a[e.buffer.uid]),e.start??(e.start=s[e.buffer.uid]),s[e.buffer.uid]+=l(e.format).stride}}const m=[];m[c.NONE]=void 0;m[c.DISABLED]={stencilWriteMask:0,stencilReadMask:0};m[c.RENDERING_MASK_ADD]={stencilFront:{compare:"equal",passOp:"increment-clamp"},stencilBack:{compare:"equal",passOp:"increment-clamp"}};m[c.RENDERING_MASK_REMOVE]={stencilFront:{compare:"equal",passOp:"decrement-clamp"},stencilBack:{compare:"equal",passOp:"decrement-clamp"}};m[c.MASK_ACTIVE]={stencilWriteMask:0,stencilFront:{compare:"equal",passOp:"keep"},stencilBack:{compare:"equal",passOp:"keep"}};m[c.INVERSE_MASK_ACTIVE]={stencilWriteMask:0,stencilFront:{compare:"not-equal",passOp:"keep"},stencilBack:{compare:"not-equal",passOp:"keep"}};function A(n,i,r,a,s,o){const e=r*a;let u=Math.max(0,n),p=0;for(i=Math.min(i,e*s);u<i;){const t=o[p++],f=i-u;t.x=u%r,t.y=Math.floor(u/r)%a,t.z=Math.floor(u/e),t.width=r,t.height=1,t.depthOrArrayLayers=1,t.x>0||f<r?t.width=Math.min(r-t.x,f):t.y>0||f<e?t.height=Math.min(a-t.y,Math.floor(f/r)):(t.height=a,t.depthOrArrayLayers=Math.floor(f/e)),u+=t.width*t.height*t.depthOrArrayLayers}return p}export{m as G,h as a,S as e,A as g,M as t};
//# sourceMappingURL=getTexelRangeBoxes-D92aref7.js.map
