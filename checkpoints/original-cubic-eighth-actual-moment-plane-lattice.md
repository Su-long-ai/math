# A coefficient- and input-sensitive unconditional upper for the true scalar eighth moment

Let \(E\subset[-H,H]\cap\mathbb Z\), \(n=|E|\), \(H\ge2\), and \(P(t)=A_1t+A_2t^2+A_3t^3+A_0\) be an integer polynomial with \(A_3\ne0\). The coefficients can vary with the alphabet. Let \(\Delta_E\) be the positive gcd of the four-root Vandermonde products \(\prod_{i<j}(x_j-x_i)\) of distinct members of \(E\). Let \(\sigma_E\) be the positive gcd of the score differences \(P(x)-P(y)\). Assume \(n\ge4\); the excluded smaller alphabets cost an absolute constant. Write \(L=H^{o(1)}\). Then the **original undilated** count \(T=\int|\sum_{x\in E} e(P(x)t)|^8dt\) satisfies
\[
 T\ \ll\ L n^4\left(n+
 \frac{\sigma_E H^6}{\Delta_E\max(|A_1|H,\,|A_2|H^2,\,|A_3|H^3)}\right).       \tag{1}
\]
In particular this gives \(T\le Ln^5\) when the fraction is at most \(Ln\). If one does not use the actual alphabet lattice, replace \(\sigma_E/\Delta_E\) by \(\gcd(A_1,A_2,A_3)\), which always gives a valid (possibly weaker) bound. Pure low-coefficient cubics at arbitrary unstructured heights **do not** satisfy the criterion in general; the unrestricted main theorem is open.

**Two analytic prices, uniform in the coefficients.** Put \(\gamma(x)=(x,x^2,x^3)\). For each fixed full three-moment defect \(b\), the number of original four-against-four tuples with this precise \(\gamma\)-difference is \(\ll Ln^4\). This is just a Fourier coefficient of the positive unrestricted \(|F_\gamma|^8\) on the three-torus, bounded by its integral. The [Bourgain–Demeter–Guth weighted discrete restriction estimate, Theorem 4.1](https://arxiv.org/pdf/1512.01565) gives \(\|F_\gamma\|_{12}\le H^{o(1)}\sqrt n\), hence the claimed eighth-moment bound by probability monotonicity. Translate and scale the interval to \([0,1]\) and use arbitrarily large ball means to recover the same exact integer equality.

For any nonconstant \(Q(t)=u t+v t^2\), the joint reading \((P,Q)\) has strong weighted sixth bound \(H^{o(1)}\|w\|_2\) for the \(L^6\) norm. This is **uniform in the real coefficients**; do not use a fixed-polynomial estimate with an uncontrolled coefficient-dependent constant. Here is the normalization: for \(Q\) quadratic, shift the real parameter to its critical point, and apply an invertible affine coordinate transformation to reduce the curve to \((z^2,z^3+\kappa z)\). In \(z=z_0+\ell h\), affinely send the first and second Taylor vectors to the two coordinate basis vectors. The new curve is
\[
  (h-\ell^2h^3/D,\ h^2+2z_0\ell h^3/D),\qquad D=3z_0^2-\kappa .
\]
For \(\kappa\ge0\) Whitney split away from the two roots \(\pm\sqrt{\kappa/3}\), taking \(\ell\) a sufficiently small fixed fraction of the nearest distance. For \(\kappa<0\) use distance to zero. Pieces of length \(O(1)\) cost trivially. On longer pieces the two displayed cubic coefficients are bounded by a small absolute constant, since \(|D|=|z_0-r||z_0+r|\) in the real-root case and \(|D|\ge3z_0^2\) otherwise, with \(|z_0|\) controlled by the larger root distance. Stop at the length of the input interval if roots are far outside; only \(O(\log(2H))\) pieces are needed. For linear \(Q\), normalize instead to \((z,z^3)\) around its inflection, with second coordinate \(h^2+(\ell/(3z_0))h^3\) after subtracting the tangent. In each case the first normalized coordinate has derivative comparable to one, the graph has bounded \(C^3\) norm and curvature bounded away from zero on the unit piece. Integer inputs are separated at scale \(1/\ell\), up to a fixed number of colours. Apply the planar discrete sixth decoupling inequality in [Demeter–Langowski, Theorem 3.2](https://arxiv.org/pdf/2104.11367#page=8) at radius of order \(\ell^2\), with arbitrarily large integrating squares. On passing to the infinite mean, the resulting exact solution sums are invariant under the real affine normalization; no periodicity of the new coordinate transform is assumed. Minkowski over the logarithmic number of pieces completes this estimate. Therefore for any exact value of the \(Q\) defect on original \(P\)-octets, the count is at most \(Ln^5\): take a Fourier coefficient, then use the sixth bound and the trivial two remaining factors \(n^2\). This also bounds the number of octets whose full three-moment vector lies on any one line in the \(P\)-plane: a nonzero direction of that plane cannot be purely vertical since \(A_3\ne0\), so choose a nonzero linear combination of its first two coordinates constant on the line.

**Actual defect lattice and its two possible ranks in the box.** Fix \(x_0\in E\) and set \(\Gamma=\langle\gamma(x)-\gamma(x_0):x\in E\rangle_{\mathbb Z}\subset\mathbb Z^3\). Its rank is three and its index is \(\Delta_E\): determinants of three generating differences are precisely the signed four-point Vandermondes with base \(x_0\); using differences from another base gives the same lattice. Put \(a=(A_1,A_2,A_3)\) and \(\Lambda=\Gamma\cap a^\perp\). Since \(a\cdot\Gamma=\sigma_E\mathbb Z\), a lattice basis of \(\Lambda\) can be completed to one of \(\Gamma\) by a vector with scalar product \(\sigma_E\). Thus its unscaled plane covolume is \(\Delta_E\|a\|/\sigma_E\). All true defects belong to \(\Lambda\). Under \(S=\operatorname{diag}(H^{-1},H^{-2},H^{-3})\), its covolume becomes exactly
\[
 d=\Delta_E\,\|(A_1 H,A_2H^2,A_3H^3)\|/(\sigma_E H^6);
\]
this uses \((Su)\times(Sv)=\det(S)S^{-T}(u\times v)\). All actual normalized vectors lie in a fixed absolute-radius Euclidean ball. If the lattice points there span rank at most one, pay the single-line \(Ln^5\). Otherwise their two successive minima are bounded by an absolute constant. Two-dimensional lattice counting gives \(O(1/d)\) points: use a shortest primitive basis vector and a reduced second vector, or Minkowski's second theorem and the standard box count \(O((1+1/\lambda_1)(1+1/\lambda_2))\). Pay \(Ln^4\) per full vector. This proves (1). Taking \(\Gamma=\mathbb Z^3\) proves the advertised coefficient-only version.

**A computable sharper version.** One can use any centrally symmetric plane convex body \(K\) known to contain *all* unscaled actual \(P\)-zero defects: in particular \(K=4(\operatorname{conv}\gamma(E)-\operatorname{conv}\gamma(E))\cap a^\perp\). The same dichotomy gives \(T\ll Ln^4[n+\operatorname{area}(K)\sigma_E/(\Delta_E\|a\|)]\), with an absolute constant. Affinely normalize the actual plane body by its John ellipse before the lattice count; if it is a segment use the line price directly. This does not assume a small high-energy subset. Although direct enumeration of true octets is unnecessary for this certificate, it need not be small.

**Arithmetic-progression inputs.** For a raw set contained in \(x_0+d[-H,H]\), use its true coordinate \(t=(x-x_0)/d\), an integer, and divide the score difference by \(d\): \(A_1=f'(x_0), A_2=d(3a_f x_0+b_f), A_3=a_f d^2\). Formula (1) is on those exact same roots, even in stationary or highly ramified classes. An independent useful saving is that \(D_1\) is a multiple of \(d/\gcd(d,f'(x_0))\). If this exceeds \(8H\), every original octet also preserves the raw sum and the single-line upper applies. The criterion does not say every sparse critical-height input is an AP of advantageous stride.

## Stronger actual bound: pool the defects rather than paying them individually

For \(K\) distinct full three-moment vectors, the cost is only \(L n^4 K^{2/3}\), not \(L n^4 K\). Indeed the positive moment density \(|F_\gamma|^8\) has \(L^{3/2}\) norm \(\|F_\gamma\|_{12}^8\le Ln^4\). Hausdorff–Young on the *three*-torus bounds the \(\ell^3\) norm of **all** its exact defect coefficients by \(Ln^4\) simultaneously. Hölder on the selected vectors proves the claim. Consequently, for
\[
 \mathcal V=\frac{\sigma_E H^6}{\Delta_E\max(|A_1|H,|A_2|H^2,|A_3|H^3)}
\]
one actually has
\[
                   T\ll L n^4\bigl(n+\mathcal V^{2/3}\bigr).                  \tag{2}
\]
The same upgrade applies to the actual convex slice area divided by its plane covolume. Use the single-line argument in the rank-one case, so no thin-body lattice error is hidden. Thus \(\mathcal V\lesssim_L n^{3/2}\), rather than just \(n\), suffices for the full desired upper. A putative \(n^{5+\delta}\) furthermore needs at least \(n^{(3+3\delta)/2}/L\) different actual three-moment defects.

**A genuine sparse critical-height range.** Let \(a_0\) be any fixed integer with \(f'(a_0)\ne0\), and allow *any* \(n\)-point subset of \(a_0+d[1,H]\). The normalized polynomial of the AP paragraph has primitive gcd at most \(|f'(a_0)|\), and cubic coefficient \(a_f d^2\); so \(\mathcal V\ll_f H^3/d^2\), without any internal distribution assumption. Hence (2) gives the full original \(Ln^5\) whenever \(d\gtrsim H^{3/2}n^{-3/4}\). In particular for \(H\asymp n^{1+\eta},\ d\asymp n^{1-\eta}\), i.e. critical ambient height \(dH\asymp n^2\), this holds for **all \(0\le\eta\le1/10\)**. For positive \(\eta\), density inside the raw progression may tend to zero by a power; neither a small raw difference set nor a bounded number of horizontal defects is required. The stationary case \(f'(a_0)=0\), or arbitrary unrelated nearby residues, is not covered by this corollary.

**Optional true shift reservoir for nonzero defects.** Let \(S\) be any nonempty finite set of integer shifts and \(E^+=E+S\) (allow the divisor loss at the enlarged polynomial height). Write \(D\) for any \(K\) distinct nonzero vectors in the original scalar plane \(a\cdot v=0\). Translating every original octet by \(h\in S\) sends its moment vector to \(\tau_h v=(v_1,v_2+2hv_1,v_3+3hv_2+3h^2v_1)\), a full-vector count on the *actual enlarged raw alphabet* \(E^+\). Each resulting vector \(w\) has at most two preimages \((h,v)\): the original scalar condition \(a\cdot\tau_{-h}w=0\) is a polynomial of degree at most two in \(h\), and can vanish identically only when \(w=0\), since \(A_3\ne0\). For chosen \(h\), \(v=\tau_{-h}w\) is fixed. Using the same full-vector \(\ell^3\) bound on \(E^+\) gives the original true cost
\[
 \sum_{v\in D}W_E(v)
  \ \ll\ L |E+S|^4 K^{2/3}|S|^{-1/3}.
\]
Keep the separate \(Ln^4\) zero-defect stock. The shift argument is analogous to the actual set enlargement used by [Brandes–Hughes on inhomogeneous Vinogradov systems](https://arxiv.org/abs/2110.02366); here the at-most-two multiplicity is for the *whole original cubic plane* and the frequency norm is evaluated on the genuine enlarged alphabet. No fixed raw translate is assumed to preserve the scalar cubic equality. This pays only when the enlarged cardinality is correspondingly small.

## Anisotropic improvement: the entire homogeneous twelve-slot line, not a per-vector eight-slot sum

Fix a direction \(v\) in the score plane and a nonconstant linear/quadratic reading \(Q\) constant in that direction, independent of \(P\). Suppose the original eight-slot moment defects are contained in \(m_0\) parallel lines with that direction (integer levels of \(Q\), or real exact levels). Let \(k_0\) bound the number of full **twelve**-slot moment vectors on the homogeneous locus \(D_P=D_Q=0\), including zero. An enclosing 12-slot box and the actual lattice suffice. Then
\[
                        T\ll L n^4 m_0 k_0^{1/3}.                              \tag{3}
\]
Indeed \(\int |F_{P,Q}|^{12}\le L n^6 k_0\) by the full cubic moment-curve critical estimate, termwise for exact twelve-slot vectors. The uniform planar sixth estimate is \(\int|F_{P,Q}|^6\le L n^3\). Hölder with \(8=(2/3)6+(1/3)12\) gives the joint eighth bound \(L n^4 k_0^{1/3}\). Any single other exact eight-slot \(Q\) level is a coefficient of the same positive moment and costs no more than that homogeneous eighth stock. Sum the \(m_0\) levels. The estimate can be combined with the \(n^5\) single-line cap rather than replacing it. Neither the twelve-slot box nor its critical \(n^6\) normalization may be replaced by eight-slot data.

For a fixed nonstationary, noninflection raw residue \(a_0\) with both \(c_1=f'(a_0)\) and \(c_2=3a_f a_0+b_f\) nonzero, use \(Q(t)=t\) on \(A\subset a_0+d[1,H]\). Then \(m_0\ll_f1+H/d\). On the homogeneous twelve-slot line \(D_1=0\) one has \(c_2 D_2=-a_f d D_3\); the step of \(D_2\) is \(\gg_f d\) and \(D_3\) is fixed by \(D_2\). Thus \(k_0\ll_f1+H^2/d\) and
\[
       T\ll_f L n^4(1+H/d)(1+H^2/d)^{1/3}.
\]
At \(H\asymp n^{1+\eta},\ d\asymp n^{1-\eta}\), this proves the unscaled \(Ln^5\) for **\(0\le\eta\le 2/9\)**, with every internal alphabet allowed. This sharpens the isotropic \(1/10\) range above for this residue. 
   
At a fixed *nonstationary inflection residue* (\(c_2=0,\ c_1\ne0\)), the step of \(D_1\) is \(\gg_f d^2\). Here the joint reading \((P(t),t)\) is equivalent for all homogeneous moments to \((t^3,t)\); the cubic coefficient does not stretch the *raw* coordinate length in this exact identity. [Hughes–Wooley, Theorem 2.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) gives joint \(L^{10}\) moment \(\le LH n^5\). Interpolate the sharp joint sixth with this tenth to obtain joint eighth \(\le L H^{1/2}n^4\); also retain \(\le Ln^5\) if it is better. Hence
\[
                  T\ll_f L n^4 H^{1/2}(1+H/d^2).
\]
On the same critical scales this closes **\(0\le\eta\le3/7\)**. A pure cubic at its stationary inflection fails the \(c_1\ne0\) assumption: arbitrary dilation there preserves the entire original cubic problem, so it cannot be treated as a gain.

**The stride conditions are genuinely modular, not limited to a small fixed raw representative.** In the notation \(c_1=f'(a_0)\), \(c_2=3a_fa_0+b_f\), the two factors of (3) satisfy
\[
 m_0\ \ll\ 1+\frac{H\,\gcd(c_1,d)}d,\qquad
 k_0\ \ll\ 1+\frac{H^2\gcd(c_2,|a_f|d)}{|a_f|d}.
\]
Thus the \(\eta\le2/9\) range also holds whenever both gcd losses are subpower, including arbitrary growing \(a_0\). For large **prime** stride, this covers every class but at most two derivative roots and one possible inflection class. In a nonpure inflection class modulo the prime, the fixed depressed change of variables \(v=3a_fx+b_f\) puts every \(v\) in \(d\mathbb Z\). After \(v=dt\) the score is a fixed multiple of \(d^2t^3+\kappa t\), up to harmless constants, with \(\kappa\ne0\). If \(|x|\ll dH\), the new integer \(t\) has height \(O_f(H)\). Thus the stronger \(\eta\le3/7\) estimate applies there too, except for finitely many primes dividing the fixed coefficients. A nonpure cubic whose derivative has no root at the prime in question therefore has the \(\eta\le2/9\) bound on **every single residue class**, without asserting it on arbitrary unions of those classes.

For nonpure \(f\), one also has the **uniform average over residue classes of any composite stride**. Let a different adversarial \(n\)-point subset of \(r+d[1,H]\) be chosen for each \(r\bmod d\), using least representatives. For \(H\ge d\), the mean of these original eighth counts is at most
\[
            L n^4 (H/d)(H^2/d)^{1/3}.
\]
Indeed \(U_r=\gcd(f'(r),d)\) and \(V_r=\gcd(3a_fr+b_f,|a_f|d)\) have \(\gcd(U_r,V_r)\) bounded solely in terms of \(f\), since \((3a_fr+b_f)^2-3a_f f'(r)=b_f^2-3a_fc_f\ne0\). One may replace \(V_r\) by \(O_f(\gcd(3a_fr+b_f,d))\). For each \(u,v\mid d\), the simultaneous divisibilities \(u\mid f'(r),v\mid3a_fr+b_f\) admit at most \(d^{o(1)}\) classes modulo \(\operatorname{lcm}(u,v)\) (a fixed quadratic of nonzero discriminant and a fixed nonconstant linear polynomial have bounded prime-power root counts per good prime, with a fixed cost for the finitely many bad primes). Their common divisor is \(O_f(1)\) whenever the pair occurs. Expanding \(U_r V_r^{1/3}\) by the trivial positive divisor majorant gives its average \(\ll_f\sum_{u,v\mid d}L u v^{1/3}/\operatorname{lcm}(u,v)\ll L\). Apply (3) with the displayed gcd factors. This proves the average at the same critical \(2/9\) threshold even though each class may choose different adversarial raw lifts. This averaging alone cannot pay the real mixed octets between different residue classes.

## Multi-class critical-height upper (no unproved modular restriction input)

Take a large prime stride \(d=p\asymp n^{1-\eta}\), \(H\asymp n^{1+\eta}\), and any collection of distinct raw residue leaves inside \(r+p[1,H]\), total cardinality \(n\); the internal sets may be arbitrary and unbalanced. First use nonstationary/noninflection residues \(p\nmid f'(r)(3a_f r+b_f)\), with \(p\nmid 6a_f\). The estimate before (3) gives **on each leaf** \(T_r\le L G n_r^4\), where \(G=(1+H/p)(1+H^2/p)^{1/3}\ll n^{1/3+3\eta}\). In an orbit average on \(\mathbb T\), if its score palette \(r\mapsto f(r)\bmod p\) has weighted modular eighth estimate \(\|\sum z_r e_p(j f(r))\|_8^8\le D\|z\|_2^8\), Minkowski in \(L^4\) gives
\[
                     T(A)\le D(\sum_r T_r^{1/4})^4\le LDG n^4.                  \tag{4}
\]
This is a scalar bound for **all cross-class octets**, not a sum of separate eighth counts. Two unconditional ways of bounding \(D\) give different input families:

* For \(k\) arbitrary used raw residues, \(D\ll k^3\): the score map has multiplicity at most three, hence the modular extension has \(\ell^2\to L^2\) norm at most \(\sqrt3\) and supremum at most \(\sqrt k\|z\|_2\). Thus \(k\lesssim n^{2/9-\eta}\) suffices for the full \(Ln^5\) without *any* internal additive condition on those \(k\) residue names.
* If each raw residue has an integer representative in a fixed interval \([-J,J]\), dropping all restrictions on those representatives except the stated good-residue status, one has \(D\ll_f L J(1+J^3/p)\). Indeed each congruent eight-slot score difference from these small representatives is a multiple of \(p\) of absolute size \(O_f(J^3)\). For arbitrary complex weights first take absolute values on physical records; each possible exact shift costs at most the homogeneous weighted eighth by Fourier orthogonality. Apply the genuine \(\ell^2\) interval bound for this fixed cubic in [Hughes–Wooley, Theorem 4.1, (4.2)](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf). No false pointwise Weyl bound on a selected subset is used. In particular every
\[
                 J\lesssim n^{\,\min(2/3-3\eta,\;5/12-\eta)}
\]
suffices at \(0\le\eta\le2/9\). For the pure cubic and \(\eta=0\), one may use **any** \(n\) points among the two raw digits \(x=r+pt,\quad 1\le r\le c n^{5/12},\ 1\le t\le C n,\ p\asymp n\). The ambient height is \(O(n^2)\) and no common shift, density in a leaf, or relation between different leaves is required. The palette may wrap in score modulo \(p\), which is explicitly paid.

There are only \(O(1)\) excluded residue names for any large prime. They may be included at no change in the final \(Ln^5\) conclusion if each has its own \(Ln^5\) certificate or, for example, at most \(O(n^{5/6})\) roots: the trivial scalar fourth bound on cubic differences gives \(T(S)\ll L |S|^6\), and a bounded number of terms is recombined by Minkowski. For the fourth bound the original fixed polynomial and original raw height are used. Nothing here asserts that a general critical-height alphabet is supported in the stated digit window or in a sufficiently small list of residues.
