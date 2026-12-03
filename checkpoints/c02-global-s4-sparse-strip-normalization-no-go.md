# C02 checkpoint — global atom-scale \(S_4\) does not by itself pay a sparse root-private CRT strip

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED normalization audit / no-go for a tempting shortcut. Scalar eighth remains OPEN.

The repository already contains two strong compatible results:

1. the genuine shared-character × voltage weighted fourth-trace theorem
   \[
   \mathfrak T
   \ll
   \beta\mu^2+n^2\beta^2\mu^2;
   \tag{1}
   \]
2. the exact common-boundary / paired-B09 intertwining and row-carry Fourier placement.

The new CRT heavy strip finally supplies a deterministic root-private common-boundary word carrier, so it is natural to ask whether (1) now closes the strip immediately.

It does not.

On a dyadic \(K\)-leaf root-private strip with row population
\[
N_{g(R)}\asymp G,
\]
one port edge has the genuine reciprocal-row weight
\[
\omega_1(r,s)
=
\frac1{N_rN_s}
\asymp
G^{-2}.
\tag{2}
\]

To write this in the weighted \(S_4\) theorem's form
\[
\sqrt{b_rb_s},
\]
one must take
\[
\boxed{
b_r\asymp G^{-2}.
}
\tag{3}
\]

Therefore on the strip
\[
\beta
=
\max_rb_r
\asymp G^{-2},
\qquad
\mu
=
\sum_{r\in\mathcal B}b_r
\asymp
\frac K{G^2}.
\tag{4}
\]

Substitution into (1) gives
\[
\boxed{
\mathfrak T_{\rm strip}
\ll
\frac{K^2}{G^6}
+
\frac{n^2K^2}{G^8}.
}
\tag{5}
\]

A complete \(K\times K\) coherent port matrix at the same edge weight has
\[
\boxed{
\mathfrak T_{\rm coh}
\asymp
\frac{K^4}{G^8}.
}
\tag{6}
\]

Hence
\[
\boxed{
\frac{\mathfrak T_{\rm strip}}
{\mathfrak T_{\rm coh}}
\ll
\frac{G^2+n^2}{K^2}.
}
\tag{7}
\]

The globally root-private strip satisfies
\[
4K\le n
\]
up to the harmless role convention, so
\[
\frac{n^2}{K^2}\ge16.
\tag{8}
\]

Thus the general weighted \(S_4\) theorem is not a strict estimate on the isolated sparse strip; its second term alone may be larger than the coherent strip benchmark.

The celebrated \(n^{-2+o(1)}\) form of (1) is sharp when the physical atom cap is
\[
\beta=n^{-2+o(1)}
\]
and the total retained mass is at the global scale.  Restricting first to a \(K\le n/4\) root-private strip makes
\[
\mu\ll1
\]
and changes the comparison.

So one may not multiply the old global atom-scale \(n^{-2}\) factor into the new strip \(K^{-1}\) Young gain.

This is a normalization issue, not a coordinate mismatch: the voltage, B09 phase and carry Fourier coordinates are all genuinely compatible.

---

## 1. Port weights on the canonical strip

A two-port walk through center \(r\) and outers \(s,u\) has
\[
\omega(W)
=
\omega_1(r,s)\omega_2(r,u),
\]
with
\[
\omega_1(r,s)=\frac1{N_rN_s},
\qquad
\omega_2(r,u)=\frac1{N_rN_u}.
\]

On one dyadic strip
\[
N_r,N_s,N_u\asymp G,
\]
so
\[
\omega_1,\omega_2\asymp G^{-2},
\qquad
\omega(W)\asymp G^{-4}.
\tag{9}
\]

The weighted physical chord-matrix theorem uses an edge amplitude
\[
\sqrt{b_cb_d}.
\]

Matching (9) portwise forces (3).  There is no additional hidden factor \(n^{-2}\) available on the strip without changing the original reciprocal-row normalization.

---

## 2. Substitute the exact strip mass into the weighted trace theorem

The general C02 theorem is
\[
\mathfrak T
\ll
\beta\mu^2+n^2\beta^2\mu^2.
\]

Using
\[
\beta=G^{-2},
\qquad
\mu=KG^{-2},
\]
gives
\[
\beta\mu^2
=
K^2G^{-6},
\]
and
\[
n^2\beta^2\mu^2
=
n^2K^2G^{-8}.
\]

This proves (5).

No prime-scale assumption was used in this substitution.

---

## 3. Compare to the coherent sparse operator

Take the complete \(K\times K\) matrix
\[
A(c,d)=G^{-2}
\]
on the strip.

It has rank one and singular value
\[
KG^{-2}.
\]
Therefore
\[
\|A\|_{S_4}^4
=
K^4G^{-8}.
\]

This is the natural phase-coherent benchmark at exactly the strip support and weight.

Divide (5) by this quantity to get (7).

Because root privacy makes \(K\) strictly smaller than \(n\), (7) gives no power saving and not even a useful constant improvement uniformly.

---

## 4. Why the old theorem is still correct and important

At the global atom normalization used in the theorem,
\[
\beta=n^{-2+o(1)},
\qquad
\mu\le1,
\]
equation (1) gives
\[
\mathfrak T
\ll
n^{-2+o(1)}\mu^2.
\]

That statement remains fully valid.

The present audit says only:

> after conditioning onto one sparse root-private heavy strip, the strip's own total mass \(\mu=K/G^2\) is too small for the global atom-cap estimate to beat the rank-one benchmark automatically.

So the weighted \(S_4\) theorem should be used **before** a sparse strip extraction when its global mass hypotheses are available, or together with an additional strip-specific delocalization.

It is not a free extra factor after the current inverse.

---

## 5. Relation to C05 row-carry Fourier

The C05 placement theorem is also fully compatible with the strip:

- exact horizontal record level may be represented by a legitimate carry frequency;
- that frequency commutes with paired B09;
- common-boundary multi-level voltage matches the physical B09 voltage coordinate.

But the carry phase is unitary.  It fixes proof order; it does not change the sparse mass calculation (4).

Likewise a normalized local \(p^{-1}\) Bessel bound applied after copying one physical closing edge into all strip prefixes must pay the actual prefix/center incidence norm.  C08's Schatten factorization is precisely the copy-free formulation of that issue.

Thus there is no independent \(p^{-1}\) factor which can simply be multiplied into (20) of the center-pair Young theorem.

---

## 6. Correct combined frontier

The following statements are simultaneously true:

1. **global physical atom scale:** shared-character × voltage has target \(S_4\) energy;
2. **root-private strip:** all-boundary one-port fibres give a genuine center-pair \(K^{-1}\) Young saving;
3. **strip center synthesis:** popular native shifts can erase that \(K^{-1}\) unless the q-column set has an additive-energy deficit;
4. **carry placement:** exact horizontal level is a legitimate Fourier coordinate in the older C05 operator order, but its phase is unitary and does not by itself reduce the sparse strip norm;
5. **formal zero curl:** leaves the common horizontal carry profile arbitrary.

Therefore the live strip-specific strictness source must still use the physical realization of the regular dense popular-shift core, rather than reusing the global atom-cap theorem as a second independent gain.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
