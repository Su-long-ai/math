# A remaining fixed pure D9 cusp must be ordinary in its even coordinates

**Scope.** Supplemental exact cut on [the residual D9 index-two pure cusp models](https://github.com/Su-long-ai/math/blob/d1a34799ba96e387bf70a4dfec7abc9bd107916d/notes/support-nonpure-d9-r6-index2-cube-and-moving-pure-cusp-cuts.md). For every rational pure center on a still-uncharged chart, a fixed-point cusp \(Q(d)=0\) forces \(r'(d)Z'(d)\ne0\). This does not rule out that cusp and does not control its odd coordinate beyond \(Q(d)=0\).

Indeed \(r(d)Z(d)\ne0\) is already necessary. Differentiate the genuine pure identity
\[
 4(l-Z^3)=r\big(108(s-d)Q^2+v r^2\big)
\]
at \(d\); this gives \(4Z(d)^2Z'(d)+v r(d)^2r'(d)=0\). Hence either both even derivatives vanish or neither does. Suppose both vanish. If \(d=0\), the prior exact rational critical-point-zero calculation applies: after \(r_s=Z_s=0\) its equations did not require the point to be moving. Otherwise set \(s_0=d=1\) by the same rational individual scale. The preceding nonzero critical-point formulas hold:
\[
 p=-3,\quad q=u+u^{-1},\quad B=3(u-1)^2/(u+2),\quad
 C=B/u,\quad l=-27(u-1)^9(u+1)^3/[u^5(u+2)^3].
\]
Here \(u\ne0,\pm1,-2\). The genuine fixed-point condition is \(Q(1)=0\), whose \(v\)-coefficient is \((h-12)/1728\). The original pivot case \(h=12\) is the preceding \(\Delta=24\) exact check, which nowhere assumes \(d\ne1\). Otherwise solve \(Q(1)=0\) for \(v\). Recover the five remaining coefficient conditions \(F_i\) (the first four coefficients of the monic \(Q\) are recovered from the square identity before solving for \(v\)); take their numerators after substituting the solved value, stripping only powers of \(h-12\). The two resultants in \(h\) of \(F_4\) against \(F_3,F_2\) have numerator gcd, up to a nonzero constant,
\[
 (u-1)^{20}(12u^4-16u^3-48u^2+24u+1)^2.
\]
The quartic has no root in \(\mathbb F_5\) and its leading coefficient is a unit there. Any rational root would have denominator prime to 5 and reduce to a root, impossible. The companion exact script checks the gcd and finite field exclusion. The denominator arising from \(u\) during this calculation uses only \(u\) and \(u+2\) (and rational constants), so every stipulated live solution is included.

Thus the true even coordinate \(r(d+t^2)-r(d)\) starts in degree two at the outstanding fixed cusp. The possible odd order is \(1+2\operatorname{ord}_{s=d} Q\ge3\). Local branch multiplicity two for the overall map is not, by itself, an exclusion of the degree-even pole that generated this problem.
