# A paid multiple-anchor spectrum on the actual CRT orbit

19 December 2026 UTC. **A positive extension of the exact
orbit main-spectrum payment. It does not upper-bound the
high-conductor remainder or close S01.** The moduli below
are genuine squarefree old-label products, not arbitrary
composite moduli. No progression asymptotic is used.

Use the actual marked energy, the original missing \(q\)
menu, and the physical GCD cutoff of the
[one-anchor comparison](polylog-friable-energy-actual-orbit-low-conductor.md).
Write \(d\) for a marked product of \(j=\lfloor L^{.69}\rfloor\)
actual old primes in the same band as before. In the
double-record upper its outside factor is \(d\).
At each real height, first positively limit the physical
source to the stock \(F^{(d)}\) with \(\gcd(n,d)\le S_0\),
where \(S_0=\exp(L^{.69})=d^{o(1)}\); the actual large
pair-GCD tail is paid separately as in the one-anchor
note. None of the angular projections below is used to
certify that physical cutoff.

## 1. Different true anchors are almost orthogonal

Fix a literal \(d\)-orbit with base representative
\(\theta_0\in[0,1/d)\). Choose a measurable set of at most
\(K\le d^u\) actual anchor indices \(t\bmod d\) in that
orbit. For distinct chosen \(t,t'\), require the true
reduced denominator
\[
       \Delta_d(t-t')=\frac{d}{\gcd(d,t-t')}\ge d^\gamma.
\]
The selected set may vary with the actual orbit and
height. It is held fixed while projecting that orbit.
For a genuine GCD class \(g\mid d,\ g\le S_0\), put
\(m=d/g\) and \(\phi=\varphi(m)\). Identify its residue
coordinates \(c\) with \(u_0=c/g\in U(m)\).
For each selected anchor use **all** unit characters
\(\chi\) of actual conductor at most \(R=d^\delta\).
There are \(m_g\le\tau(d)R\) such characters.

In the residue-coordinate Hilbert space take the
unit-norm columns
\[
 \psi_{t,\chi}(u_0)=\phi^{-1/2}\chi(u_0)e(-u_0t/m).
\]
With conjugation in the first slot of the inner product,
their actual input data are precisely
\(\phi^{-1/2}S_{g,\chi}(\theta_0+t/d)\), where
\[
 S_{g,\chi}(\theta)=
   \sum_{\substack{n\in A_B(H)\\(n,d)=g}}
                \overline{\chi(n/g)}\,e(n\theta).
\]
These are true twisted sums, not arbitrary labels
attached to selected high points.

Columns at the same anchor are exactly orthogonal.
Across two different anchors, let
\(\Delta_m=m/\gcd(m,t-t')\ge\Delta_d(t-t')/g\).
The actual squarefree CRT factors the inner product
over the primes of \(m\). At a prime outside
\(\Delta_m\) the local factor is zero unless the
character ratio is principal. At a prime in
\(\Delta_m\), the normalized factor has absolute value
\(1/(p-1)\) for a principal ratio, and at most
\(\sqrt p/(p-1)\) otherwise by the ordinary Gauss sum.
Since the conductor of the ratio divides the product
of the two actual conductors, this gives
\[
  |\langle\psi_{t,\chi},\psi_{t',\chi'}\rangle|
       \le d^{o(1)} R/\Delta_m .
\]
Thus the off-diagonal row bound of the Gram matrix is
\(d^{u+2\delta-\gamma+o(1)}=o(1)\) if
\[
                         u+2\delta<\gamma.                  \tag{1}
\]
Its inverse has bounded operator norm. This does not
use statistical independence of character phases.

## 2. Main payout on the actual marked norm

Project the true GCD-class residue vector orthogonally
onto the span of all its chosen-anchor columns, and
reconstruct the main function on the literal orbit by
the finite inverse DFT. Fix a class \(g\) and put
\[
        B_g=\sum_{t,\chi}|S_{g,\chi}(\theta_0+t/d)|^2 .
\]
If \(v\) is the projected residue vector, the inverse
Gram bound gives \(\|v\|_2^2\ll B_g/\phi\). The
coordinate bound, from the \(K m_g\) unit columns each
having coordinate modulus \(\phi^{-1/2}\), is
\(\max_c |v_c|^2\ll K m_g B_g/\phi^2\). Therefore
\[
              \sum_c |v_c|^4
                      \ll K m_g B_g^2/\phi^3.               \tag{2}
\]
For each true character let \(X_\chi\) be
\(|S_{g,\chi}(\theta)|^2\) restricted to the actual
selected anchor sites, zero elsewhere. Repeating
\(B_g\) on its literal orbit is exactly
\(dP_d\sum_\chi X_\chi\). After the original \(P_q\)
the union of the selected sites has cardinality at
most \(qK\) on every \(d\)-orbit; overlaps only lower
this number. Thus
\[
 \|P_dP_q\textstyle\sum_\chi X_\chi\|_2^2
       \le (qK/d)\|P_q\textstyle\sum_\chi X_\chi\|_2^2 .
\]
For each \(\chi\), positivity gives
\(\|P_q X_\chi\|_2^2\le E_q(S_{g,\chi})\le E_q(F)\),
the latter by the true additive expansion with
twist coefficients of modulus one. Sum over the same
\(m_g\) characters by Cauchy, not over arbitrary
possible masks. Applying the \(\ell^2\) triangle
inequality to (2) outside the \(q\)-average, then
summing disjoint classes \(g\), yields
\[
 Z_{d,q}(F_{\rm main})
      \ll qd\sum_{g\mid d,\ g\le S_0}
          \frac{K^2m_g^3}{\varphi(d/g)^3} E_q(F)
      \le q\,d^{-2+2u+3\delta+o(1)}E_q(F).                 \tag{3}
\]
Every scale and projector in this bound is the actual
one from the marked norm. The possible choices of
anchor sets are not summed.

The residual is orthogonal to the whole chosen span.
Its evaluation at a selected anchor plus a relative
rotation of reduced denominator at most \(R\) is
therefore exactly zero: on \(U(m)\) the relative
additive character factors through the units of a
divisor of that reduced denominator and is in the
low-conductor character span times the anchor phase.
This is a statement about actual relative positions,
not absolute circle denominators, and does not promise
that the anchors cover most of the remaining energy.

Including the original outside \(d\) and the actual
old-label menu, the log exponent relative to the
marked norm is \((b(2u+3\delta)-.721+o(1))j\log L\).
For example \(u=.15,\delta=.05,\gamma=.30\) gives
the strict Gram margin .05 and the menu margin .046
at \(b=1.5\). The original \(\log q_{\max}=o(j\log L)\)
is unchanged. All statements concern the analytically
projected main; the mixed-norm triangle inequality
separates it from the actual residual.

## 3. The genuine CRT block strengthening

Choose **before the orbit calculation** a factorization
\(d=\prod_{\ell=1}^k d_\ell\) into coprime real subproducts
of its labelled primes, with \(k\) fixed and each
\(\log d_\ell\gg\log d\). For example one may split the
sorted real primes into consecutive groups of comparable
log-products. This costs no additional label menu.
Write \(g_\ell=(g,d_\ell)\), \(m_\ell=d_\ell/g_\ell\).
The actual additive coordinates are
\(t/d=\sum_\ell t_\ell/d_\ell\bmod 1\); this map of
coordinate tuples onto the orbit is bijective.
On \(U(m)=\prod_\ell U(m_\ell)\) the phase of the
\(\ell\)-th column uses
\(e(-(g/g_\ell)u_0t_\ell/m_\ell)\), and the extra
multiplier \(g/g_\ell\) is a unit there.

In each block allow \(K_\ell\le d_\ell^{u_\ell}\)
selected anchor coordinates, with distinct coordinates
separated by reduced denominator
\(\ge d_\ell^{\gamma_\ell}\).
Use block characters of conductor
\(\le R_\ell=d_\ell^{\delta_\ell}\), and require
\(\gamma_\ell>u_\ell+2\delta_\ell\).
Take any actual subset of the Cartesian product of
these block anchors, including all the selected
block-product characters at each retained anchor.
For each true \(g\)-class the full product Gram is
the exact tensor product of the block Grams above;
an anchor subset takes a principal submatrix.
Hence its inverse norm is still bounded uniformly.
This includes global anchors differing in only one
block, with no need for their global denominator to
meet a single large threshold.

Repeating (2)--(3) with at most \(\prod K_\ell\)
actual anchor sites and at most \(d^{o(1)}\prod R_\ell\)
product characters per anchor gives
\[
 Z_{d,q}(F_{\rm main})
       \le q\,d^{-2+o(1)}
               \prod_\ell d_\ell^{\,2u_\ell+3\delta_\ell} E_q(F).
\]
For common exponents as in the numerical example,
this has the same actual menu budget as (3).
At each selected anchor the residual vanishes for
offsets whose reduced denominator in **each true CRT
block** is at most that block's \(R_\ell\).
A bound on a single global denominator is not a
substitute for these coordinate bounds.

## 4. What is not paid

No estimate here implies that all true large orbit
values fit the chosen anchor neighborhoods. Even a
projection that kills some of the largest samples
does not bound the remaining full-circle norm, and
its complement is not a positive physical stock.
A separate upper for the residual is required.
In particular full character orthogonality on a block
dividing \(d\) does not automatically give a new
transverse congruence: in the true same-\(h\) row,
the usual ratio cross numerator is \(h\) times a true
cross-difference, so the congruence at that block is
already automatic when the old mark divides \(h\).
