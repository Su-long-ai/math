# Three genuine high angles and two long-rich divisor projections

18 December 2026 UTC. **Paid angular subregions and an exact necessary
structure for the remaining signed receiver. No bound for that receiver
is asserted.** The physical acceptor is the genuine marked count in
[the two-bank CRT reduction](polylog-friable-energy-double-bank-crt.md),
not a quotient stock with artificial residue lifts.

Freeze the genuine cutoff \(y\le C(\log V)^{3/2}\) and a smooth
alphabet at all heights; \(H\) is at polynomial height in \(V\).
Use the same envelope \({\cal E}_H=K H^\beta\ge H^\beta\), with
\(\beta<3/4\) sufficiently close to \(3/4\) (for example
\(\beta=.7498\)). Write
\[
 F(\phi)=\sum_{n\in A(H)}e(n\phi),\qquad
 X=|F|^2,\qquad r(h)=\widehat X(h),\qquad
 N=|A(H)|,\qquad E=\int X^2\le{\cal E}_H .
\]
All norms on the circle use probability measure, and all powers below
allow the uniform \(H^{o(1)}\) losses. The true smooth marks are
\(p\in[P,yP]\), \(q\in[Q,yQ]\), and \((p,q)=1\).
For the explicit gates take \(P=Q=H^{.01}\). The divisor menus have
sizes at most \(H^{o(1)}P^{1/3}\) and \(H^{o(1)}Q^{1/3}\).
Short original physical slots can first be removed exactly as in
the two-bank reduction.

## 1. Exact angles and the small short-block ratio

Let \(P_d f(\phi)=d^{-1}\sum_{a\bmod d}f(\phi+a/d)\).
This is a real rotation average (not a Fourier majorization).
\(P_d F\) at the original **unmasked** support is exactly the exponential
sum over true multiples of \(d\). For fixed \(p,q\), a valid full-stock
positive enlargement of the physical count is
\[
       C_{p,q}=\int (P_qF)\overline{P_pF}\,X .                  \tag{1}
\]
All enlargements are made before the angular calculations, on
actual counts. For example a unit condition on genuine left cofactors
may be kept if desired, but it cannot be deleted from an exact
formula for a unit-restricted count after taking Fourier absolute
values. No such cut is required for the estimates below.

Put \(m=pq\) and, for one actual orbit, \(Z_j=F((\theta+j)/m)\),
\(0\le j<m\). The normalized orbit DFT is
\(\widehat Z(\mu)=e(\mu\theta/m)W_{H,m}(\mu;\theta)\) in the
notation of the two-bank note. Thus
\[
 U_C=m^{-1}\sum_j|Z_j|^2,\qquad
 U_A=m^{-1}\sum_j|P_qZ_j|^2=U_{H/q,p}(\theta),\qquad
 U_B=m^{-1}\sum_j|P_pZ_j|^2=U_{H/p,q}(\theta).
\]
Here \(P_q Z\) keeps actual residue blocks \(\mu=q\alpha\)
and their literal quotient \((qa-q\alpha)/(pq)=(a-\alpha)/p\);
the other block statement is symmetric. Their potential shared
block is \(\mu=0\); if opposite units are kept in the original
left stock, that common block is absent by the original
cross-coprimality. We do not use its deletion in (1).

Write \(R_{\rm orb}=\widehat{|Z|^2}\) for the right orbit
coefficient vector. Its \(r\)-coordinate has the carry phase
\(e(r\theta/m)\) times the actual carry-explicit coefficient:
\(\mu-\nu=r+mc\) contributes \(e(c\theta)\).
In particular
\[
 \|R_{\rm orb}(\theta)\|_2^2=m^{-1}\sum_j|Z_j|^4,\qquad
        \int_0^1\|R_{\rm orb}(\theta)\|_2^2\,d\theta=E.
\]
Only the last, **whole-circle** identity equals \(E\).
Restricting actual right points before the orbit DFT only decreases
the norm bound, by Parseval. With different actual right stocks the
whole-circle quantity is the corresponding mixed energy.

The two full left projections depend on independent CRT indices
\(j\bmod p\) and \(j\bmod q\), so their product has squared norm
\(U_AU_B\) in normalized orbit measure. On the actual orbit mask
\(\sqrt{U_AU_B}\le\lambda U_C\) the absolute contribution to (1)
is at most \(\lambda\int U_C\|R_{\rm orb}\|_2\).
In the sum over actual label pairs,
\[
 \sum_{p,q}\int U_C^2\ll H^{o(1)}\bigl(E+(PQ)^{1/3}N^2\bigr);
 \qquad \sum_{p,q}\int\|R_{\rm orb}\|_2^2
                         \ll H^{o(1)}(PQ)^{1/3}E.
\]
The first uses actual divisor recovery from each physical
\(h\ne0\) divisible by \(pq\); \(h=0\) has the separate menu
\((PQ)^{1/3}N^2\). Thus the mask is paid at cost
\(\lambda {\cal E}_H(PQ)^{1/6+o(1)}\).
One can use \(\lambda=H^{-.0034}\) at the stated sample scales.
This is an angular mask, not a restriction to certain physical
quotient differences.

## 2. Original low amplitudes and genuine zero rotations

First use the unsplit left factors in (1) to remove right angles
\(|F|\le A_0=H^{.203}\). The bound per mark pair is
\(A_0^2\sqrt{N_{H/p}N_{H/q}}\); the total exponent is
\(.742666\ldots\). On the remaining real angles split each
left input into \(F_{\rm lo}\) and \(F_{\rm hi}\) using
\(\Lambda=H^{.20}\). The difference between the original product
and the high–high product is the first low factor times the
**unsplit** second factor, plus the unsplit first factor times the
second low factor, minus the double low product (with the usual
conjugates). Use \(\|P_dF_{\rm lo}\|_\infty\le\Lambda\).
The two single-low costs are at most
\(\Lambda\sqrt{N_{H/p}E}\) and \(\Lambda\sqrt{N_{H/q}E}\).
The double-low cost is at most \(\Lambda^2N\).
With true label menus their exponents at \(\beta=3/4\) are
\(.746666\ldots,\ .746666\ldots,\ .74\), respectively. The
same bounds save relative to \({\cal E}_H\) near this \(\beta\).
The truncated \(P_d F_{\rm hi}\) is not the original marked
smooth stock and was not assigned its squared norm.

One can remove the genuine zero rotations after this split.
Write \(P_d^*=P_d-I/d\), a positive kernel of mass \(1-1/d\),
not a re-normalized average. The double zero rotation costs
at most \(E/(pq)\) per label pair. The error of a \(q\)-side
zero rotation paired with the other side is at most
\[
 q^{-1}\int |F|^3 P_p|F|
 \le q^{-1} E^{1/2}\left(\int X P_p X\right)^{1/2}.
\]
Indeed orbit Jensen and Cauchy give the displayed inequality.
On summing \(p\), literal nonzero \(p\mid h\) gives
\(\sum_p\int X P_p X\ll H^{o(1)}(E+P^{1/3}N^2)\).
Together with \(\sum_q1/q\ll H^{o(1)}Q^{-2/3}\), the
one-zero rotation costs
\({\cal E}_H P^{1/6}Q^{-2/3}H^{o(1)}\), saving \(H^{.005-o(1)}\)
in the balanced case; the other side is symmetric. Zero rotations
are different from zero physical Fourier differences.

There is an independent positive upper bound for the high–high
absolute integral, whether or not these rotation enlargements
are made. Since \(|F_{\rm hi}|\le\Lambda^{-1}X\) at actual
points, enlarge to
\[
 \Lambda^{-2}\int XP_qX P_pX
  =\Lambda^{-2}
     \sum_{\substack{h_0+h_1+h_2=0\\q\mid h_1,\ p\mid h_2}}
                       r(h_0)r(h_1)r(h_2).                    \tag{2}
\]
The three legs are all genuine unshortened difference stocks.
When all three differences vanish the sum over labels is
\((PQ)^{1/3}N^3\) up to subpower factors. When just one vanishes
the other two are the same up to signs; recover each label on a
nonzero leg by literal divisor counting, and pay at most one
unconstrained label menu. Thus after \(\Lambda^{-2}\) these
cases have exponent at most \(.686666\ldots\) at \(\beta=3/4\).
For a strictly nonzero leg \(|h_j|\le B\), both labels are
divisor-recoverable, the opposite two factors cost at most \(E\)
by genuine shift Cauchy, and the real short interval gives
\(\sum_{0<|h|\le B}r(h)\ll H^{1/3+o(1)}B^{1/3}\).
Thus this short sector is paid when \(B\le H^{.20-\eta}\).
The unpaid absolute target in (2) is the strict three-difference
total below \(H^{1.15}\) with fixed slack at the sample threshold;
it is not the existing three marked or shortened legs with a
\(1.19\) budget. If \(P_p^*,P_q^*\) are kept in the unmasked
positive angular product instead, the exact physical multipliers
are \(1_{p\mid h_2}-1/p\) and \(1_{q\mid h_1}-1/q\).
Their strict gap expansion is signed, not a termwise positive sum.
No bound for this signed remainder is inferred.

## 3. Effective denominators of actual rotations

For \(D\le q\) let \(P_q^{\le D}\) be the subaverage over the
actual \(q\)-rotations whose **reduced** denominator is at most
\(D\); each still has weight \(1/q\). The number of such points
is at most \(D\tau(q)\). For any angularly truncated input \(G\)
with \(|G|\le |F|\) an actual orbit Cauchy gives
\[
 |P_q^{\le D}G|^2\ll H^{o(1)}(D/Q) P_q^{\le D}X.
\]
The full-circle integral on the right tested against \(X\)
is positive and has the exact Ramanujan expansion
\[
 \int X P_q^{\le D}X
   =\frac1q\sum_{h}r(h)^2\sum_{\substack{d\mid q\\d\le D}}c_d(h).
\]
For \(h\ne0\), sum over the actual smooth \(q=dq'\) with
\(q\asymp Q\) allowing the subpower overshoot. Use the true
quotient menu \((Q/d)^{1/3}\) and
\(|c_d(h)|\le\sum_{e\mid(d,h)}e\). Writing \(d=e\ell\) gives
\[
 Q^{-2/3+o(1)}
 \sum_{\substack{e\mid |h|\\e\le D}}e^{2/3}
    \sum_{\ell\le D/e,\ \ell\ {\rm smooth}}\ell^{-1/3}
 \ll H^{o(1)}Q^{-2/3}D^{2/3}.
\]
Here the inner weighted sum is subpower and the first sum has
only divisor-many entries from a **nonzero** literal gap.
For \(h=0\) instead, the actual smooth \(d\) sum of
\(d^{-1/3}\varphi(d)\) is \(O(H^{o(1)}D)\).
Consequently,
\[
 \sum_q\int X P_q^{\le D}X
       \ll H^{o(1)}Q^{-2/3}\bigl(D^{2/3}E+DN^2\bigr).
\]
The same holds for the other side; \(D^{1/3}N^2\ll{\cal E}_H\)
at the sample mark scales. Two applications of scalar Cauchy
(first in the actual angle with weight \(X\), then on each true
label menu) pay the subregion with effective denominator bounds
\(D_q,D_p\) at cost
\[
 {\cal E}_H (PQ)^{1/6+o(1)}
                 \bigl[(D_q/Q)(D_p/P)\bigr]^{5/6}.             \tag{3}
\]
The Ramanujan calculation is made only on full positive integrals;
one can drop earlier actual masks for these upper bounds by
positivity. It is not a signed expansion of a cut circle.

Decompose both rotations into actual reduced-denominator dyads.
For example their product \(\le H^{.0159}\) is paid at the sample
scales by (3). One full side permits the other effective denominator
to be \(<H^{.006}\) with strict slack; two symmetric cutoffs
can approach \(H^{.008}\). With nonzero shifts, the anchor and the
two translated angles are three distinct points. Since \(p,q\)
are coprime, the true reduced denominator of the difference of the
two neighbours is the product of their reduced denominators.

## 4. Local occupancy and certified long-rich projections

First define the **actual** short/thin function
\[
 S(\phi)=N+
 \sum_{\substack{h\ne0\\ |h|\le H^{.15}\ {\rm or}\ r(h)\le H^{.05}}}
                          r(h)e(h\phi),\qquad R=X-S.
\]
The sum is a union, and \(S,R\) are real by symmetry of \(r\).
Short gaps use a true translated window of width \(H^{.15}\)
after choosing one root, followed by \(r(h)\le N\). Thin gaps
use \(r(h)^2\le H^{.05}r(h)\). Zero contributes \(N^2\).
Consequently
\(\|S\|_2^2\ll H^{2/3+.05+o(1)}\).
Call a point bad if \(|S|>H^{-.002}X\). Then
\(\|F1_{\rm bad}\|_4^4\le H^{.004}\|S\|_2^2\).
One may delete any of the three relevant points being bad at
total cost at most
\[
 H^{o(1)}(PQ)^{1/3}{\cal E}_H^{3/4}\|F1_{\rm bad}\|_4.
\]
For a bad left point take absolute values inside its true rotation
average, use \(L^4\) contraction, and use Hölder on the other
left factor and the real right \(X\). For a bad right point the
\(L^2\) cost of \(X1_{\rm bad}\) is \(\|F1_{\rm bad}\|_4^2\).
All arbitrary additional outer cuts are allowed on these positive
error bounds. At the sample scales the final exponent is
\(.749333\ldots\) at \(\beta=.75\), still below the envelope
for \(\beta=.7498\). At all retained actual points
\(R=X(1+O(H^{-.002}))\). No global pointwise positivity of \(R\)
has been proved.

Here is the order of further masks; it matters for the local
occupation estimate. Use this certification and actual high-band
decompositions on the **full** left rotating inputs before
restricting the denominators of the rotations. Let the true
amplitude dyads of the two left inputs be \(H^{t_q},H^{t_p}\),
and of the right anchor be \(H^\sigma\) (meaning constant
factor dyads). At a particular anchor \(\phi\), count the actual
certified/high points of the indicated band in its full \(q\)- and
\(p\)-cosets. Write \(J_q(\phi),J_p(\phi)\) for these counts and
\(\alpha_q=J_q/q,\ \alpha_p=J_p/p\). Zero-count terms have
nothing to contribute. There are \(O(\log H)\) amplitude or
occupation dyads per variable. Use dyadic density masks constant
on their **own** cosets, i.e. independent CRT coordinates for
the two sides. On a mask with \(J_q\) bounded above, coset Cauchy
gives
\(\|P_q Z_{\rm band,good}\|_{2,\mathrm{mask}}^2
 \le \alpha_q U_C\) with the dyadic upper bound, and the same
for \(p\). The product norm of the two masked left factors
still factors on the whole orbit. The right certified/high
mask stays in the right vector and can only lower its Parseval
norm. By §1 any density dyad with product at most
\(H^{-.0068}\) (up to harmless fixed factors) is paid. Thus the
retained anchor has local, not merely orbit-maximal,
\(\alpha_q\alpha_p\gtrsim H^{-.0068}\).
After applying this gate, remove the zero/low-denominator rotations
of §§2–3 from the remaining signed expression, preserving the
already selected masks. A partial rotation subaverage is **not**
a product of the two CRT-coordinate functions and does not inherit
the occupation norm factorization. The occupation counts in what
follows are always from the original full cosets, even after the
subaverages are cut.

Two further amplitude deletions cost a fixed relative power.
If \(|t_p-t_q|>.007\), bound the weaker left factor in
\(L^\infty\) by the weaker band height and bound the stronger
left factor in \(L^2\) by
\(\sqrt E\,H^{-\max(t_p,t_q)}\) from its true high band.
An anchor-dependent retained subset of rotations is bounded first
by the full absolute rotation average, which is the \(L^2\)
contraction; no norm identity for a moving signed mask is used.
The right has \(L^2\) norm \(\sqrt E\).
If \(2\sigma-t_q-t_p>.007\), use both left suprema and
\(\int_{\text{right band}} X\le E H^{-2\sigma}\).
The full label-menu exponent \(.006666\ldots\) is strictly
less than \(.007\) in both cases. Therefore on the remainder
\[
 2\sigma+t_p-3t_q\le .021,\qquad
 2\sigma+t_q-3t_p\le .021.                                    \tag{4}
\]

Finally the true smooth-label sum of the short/thin projection
norms satisfies
\[
 \sum_q\|P_q S\|_2^2\ll H^{o(1)}
          \bigl(\|S\|_2^2+Q^{1/3}N^2\bigr)
          \ll H^{2/3+.05+o(1)}.
\]
The first bound charges divisors of actual nonzero \(h\) and the
zero mode separately. At a given retained true anchor,
\(P_q X\gtrsim\alpha_q H^{2t_q}\), because that many original
certified left band points occur in the full actual coset.
If \(|P_q S|>\tfrac12 P_qX\), apply Chebyshev to that threshold
and the preceding summed \(L^2\) ledger. The scalar product with
any retained denominator subaverage is pointwise bounded by
\(H^{2\sigma+t_q+t_p}\alpha_q\alpha_p\) up to dyad constants.
Only the free \(p\)-menu \(H^{.003333\ldots+o(1)}\) is paid
after the \(q\)-sum. The resulting error per dyad is at most
\[
 H^{.72+o(1)}H^{2\sigma+t_p-3t_q}\frac{\alpha_p}{\alpha_q}
             \ \ll\ H^{.7478+o(1)}
\]
by (4) and \(\alpha_q\alpha_p\gtrsim H^{-.0068}\), each
density being at most one. The other side is symmetric.
Therefore on the surviving **same actual anchor** both
\[
 P_qR\ \ge \tfrac12 P_qX \ \gtrsim\alpha_q H^{2t_q},
 \qquad
 P_pR\ \ge \tfrac12 P_pX \ \gtrsim\alpha_p H^{2t_p}             \tag{5}
\]
hold. These are genuinely native projections of long rich physical
differences: their Fourier terms have \(|h|>H^{.15}\),
\(r(h)>H^{.05}\) and, respectively, \(q\mid h\) or \(p\mid h\).

The remaining expression is still the original **signed** angular
pairing, with all these actual masks and the true positive inequalities
(5) available as certificates. They give magnitude information, not the
complex phases. These functions also need not be nonnegative outside
the actual masks. Neither (2) nor the present angular restrictions
bound the unrestricted surviving S01 term.
