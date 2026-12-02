# A global, menu-free genus-at-most-one cut on the original nonpure q-colour fibre

**A genuine \(M^\eta n^5\) cut, not a supply theorem.** Consider the original [weighted two-colour trace](support-weighted-two-colour-trace.md) with actual, clean integer four-blocks and switched partners. For the normalized nonpure depressed cubic \(f(X)=X^3+\kappa X,\ \kappa\ne0\), a stored block \((X,Y,A,B)\) carries
\[
 a=f(X)-f(Y),\qquad b=f(B)-f(A),\qquad t=a-b\ne0,
\]
the native prime \(p\mid t\), and an independent switched prime \(q\nmid t\) dividing the **nonzero exact** switched difference \(a-a'\) from its actual partner at the same level. The two original q-colours are \(s=a\bmod q,\ s-t=b\bmod q\). Work on the stated whole-q score-injective support, with nonzero genuine partner chord scores and polynomial heights in the original \(M\). Exclude \(q\le\max(3,D^2)\) and the finitely many prime divisors of the nonzero \(\kappa\) or any normalization denominators. The extra small-prime threshold is fixed once \(D\) is fixed. The input can be obtained from an integer-coefficient cubic \(P(X)=\alpha X^3+\beta X^2+\gamma X+\delta\) using the integer affine coordinate \(U=3\alpha X+\beta\), \(\kappa=9\alpha\gamma-3\beta^2\), and a common nonzero score factor \(27\alpha^2\) away from its bad primes.

**Claim.** Fix \(D\). The original marked octuples whose first q-reduced four-block belongs to **some** geometrically integral algebraic curve of degree at most \(D\) inside the actual product fibre
\[
        E_s\times E_{s-t},\qquad E_c:\ f(x)-f(y)=c,
\]
whose normalization has genus at most one and whose two pair projections are nonconstant, have total physical count \(O_{D,\eta}(M^\eta n^5)\), including the marked primes. The curve can vary arbitrarily even with the whole record and can be defined over \(\overline{\mathbb F}_q\) rather than over \(\mathbb F_q\). No list or height of the curves is assumed. The swapped orientation or choosing the other marked block instead costs only fixed constants. The restriction to both projections nonconstant is essential: each product has horizontal and vertical genus-one curves through every point.

## 1. The actual chord elliptic family has a moving pole set of j

In the affine score fibre with \(c\ne0\), put \(h=x-y,\ u=x+y\). Then \(h(3u^2+h^2+4\kappa)=4c\). The substitutions
\[
 x_w=12c/h-4\kappa,\qquad y_w=36cu/h
\]
give the birational short Weierstrass model
\[
        y_w^2=x_w^3-48\kappa^2x_w-128\kappa^3-432c^2.
\]
The excluded singular scores are exactly \(c=0\) and \(27c^2+16\kappa^3=0\): at infinity the original cubic is smooth, and an affine singularity has \(f'(x)=f'(y)=0\). Thus the elliptic \(j\)-invariant on the smooth scores is
\[
 J(c)=-\,\frac{4096\kappa^6}{H(c)},\qquad H(c)=c^2(16\kappa^3+27c^2).
\]
Its three geometric poles are \(0,\pm\sqrt{-16\kappa^3/27}\), likewise in the retained characteristic. Since \(t\) is a q-unit and \(q>3\), the nonidentity translation \(c\mapsto c+t\) has order \(q>3\) on the geometric affine line. It cannot preserve this size-three finite set. In characteristic zero a nonzero translation has no finite orbit. Thus there is a pole of \(J(c)\) at which \(J(c-t)\) is regular in either field.

## 2. A low-genus correspondential carrier has an arithmetic score certificate

Normalize the projective closure of a proposed integral carrier in the physical \(\mathbb A^4\). Provided both target cubics are smooth, each nonconstant pair projection extends to a morphism of smooth projective curves. Its degree is at most \(D\): composing with a nonconstant coordinate of its elliptic target has degree at most \(D\), bounded by the generic source-coordinate hyperplane section in \(\mathbb P^4\). Since \(q>D\) these maps are separable. Genus zero cannot map nonconstantly to an elliptic curve, by Riemann–Hurwitz.

For geometric genus one, choose an origin on the normalized source over \(\overline{\mathbb F}_q\). After translating each target origin, a nonconstant map of elliptic curves is an isogeny (the usual rigidity lemma). Composing the dual of the first isogeny with the second gives an isogeny between the two score elliptics of degree \(\le D^2\), prime to \(q\). Its kernel has abstract type \(\mathbb Z/r\times\mathbb Z/m\), \(r\mid m\). Its \(r\)-torsion has size \(r^2\) and is the entire \(E_s[r]\), so factoring multiplication by \(r\) leaves a cyclic isogeny of degree \(N=m/r\le D^2\), including \(N=1\) (isomorphism). These statements are over the algebraic closure and do not require an \(\mathbb F_q\)-rational point of the proposed source.

Use the integral, monic classical modular polynomial \(\Phi_N(J_1,J_2)\) to encode a cyclic isogeny (\(\Phi_1=J_1-J_2\)); the moduli interpretation in characteristic not dividing \(N\) is precisely [Sutherland, MIT 18.783, Theorem 20.4 and Lecture 22 introduction](https://ocw.mit.edu/courses/18-783-elliptic-curves-fall-2025/mit18_783_f25_lec22.pdf#page=1). The polynomial is monic in each separate variable up to sign at \(N=1\), so at the above unmatched pole of \(J(c)\) its leading \(J(c)\)-degree term has strictly lower valuation than every other term. Therefore \(\Phi_N(J(c),J(c-t))\) is not identically zero in each retained characteristic, not just in characteristic zero. This also proves nonidentity independently for \(J(a),J(b)\) with independent variables.

Clear the powers of \(H(a)\) and \(H(b)\) according to the two degrees of each \(\Phi_N\), yielding fixed-degree integer polynomials \(G_N(\kappa,a,b)\). Define
\[
     \mathscr P_D(\kappa,a,b)
        =H(a)H(b)\prod_{1\le N\le D^2}G_N(\kappa,a,b).
\]
If a proposed genus-at-most-one carrier exists on the q-fibre, or one of its target cubics is singular, then \(q\mid\mathscr P_D(\kappa,a,b)\). All coefficient heights of \(\mathscr P_D(\kappa,\cdot,\cdot)\) are uniformly \(M^{O_D(1)}\), since the modular polynomials, not the carriers, are fixed and \(\kappa\) has polynomial height. The visible score polynomial \(\mathscr P_D(\kappa,c,c-t)\) is nonzero at each retained prime, so its zero colors form a uniformly bounded list. This bounded list *alone* is insufficient for the weighted lower; the next step attaches the actual q label.

## 3. Attach q on a true block, or pay the exact zero block

For fixed nonzero integer \(\kappa\), the composite
\[
       \mathscr P_D\big(\kappa,f(X)-f(Y),f(B)-f(A)\big)
\]
is a nonzero polynomial of fixed degree in the four true roots: the two independent pair differences give a dominant map to the two score coordinates. Count the original off-diagonal marked records in two parts.

* **The composite is nonzero on the true block.** At most \(O_D(1)\) permitted large q labels divide its polynomial-height nonzero value if the bank has fixed-power size, or \(O_D(\log(2M))\) without that scale. The native p attaches to the nonzero true \(t\). At a now known \(q,s,t\), choose one true graph endpoint of the unseen first chord in \(\le n\) ways. Its partner endpoint is unique on the whole-q score-injective support. The exact remaining nonzero chord score of the unseen block is now \(a'-t\); an integer difference \(f(B')-f(A')=a'-t\) has only \(M^{o(1)}\) actual representations by ordinary gap divisibility and the remaining quadratic. With \(n^4\) first blocks the count is \(O_{D,\eta}(M^\eta n^5)\).
* **The composite is exactly zero on the true block.** The grid zero bound gives only \(O_D(n^3)\) first blocks. Do not attach q yet. At fixed exact \(t\) there are \(\le n^2 M^{o(1)}\) partners by choosing the two endpoints of the first unknown chord and then solving its exact other chord. Each true off-diagonal partner attaches q via its nonzero exact \(a-a'\); p attaches as before. This is the same \(O_{D,\eta}(M^\eta n^5)\) bound, even if the modular carrier itself has arbitrarily many points.

This uses the same physical eight roots and *both original* marks at every step. Multiplying by the same four reciprocal row floors and the single outside \(n^{-4}\) converts it to the corresponding paid part of the weighted trace. In the canonical local cell with one selected edge per exact \(a\), the polynomial \(\mathscr P_D(\kappa,a,a-t)\) instead has only \(O_D(1)\) exact zero edges. Counting at most \(n\) partner edges at each fixed \((q,s)\) yields \(O_D(En+Qn)\) atoms up to subpowers, negligible relative to the local common-pool lower after the original four pads when \(E\gg n,Q\) by a power.

## 4. Scope and a real switched colour obstruction

The nonpure hypothesis matters because pure score elliptics are all \(j=0\) geometrically. The earlier [pure overlapping-pole calculation](support-overlapping-pole-fermat-isogeny-cut.md) uses different hypotheses and is not implied by this result. Conversely the new nonpure cut needs no pole overlap of the carrier, because the geometric \(j\)-variation itself bounds the isogeny locus. No bound follows here for genus at least two, unbounded-degree carriers, or arbitrary true tuples without a carrier. In particular the theorem does not establish that the remaining weighted mass is covered by such curves.

The [true branch-disjoint cycle fixture](support-two-finite-branch-value-decoder.md) has \(q=12853,\ \kappa=-1,\ s=1865,\ s-t=8285\). Its actual score elliptics have \(j\)'s \(2738,11645\) and \(\mathbb F_q\)-point counts \(12902,12734\). In fact they are not isogenous even geometrically: the Frobenius quadratic fields are \(\mathbb Q(\sqrt{-12277})\) and \(\mathbb Q(\sqrt{-9253})\), different; both traces are prime to \(q\). To see that no passing to a finite field extension can identify the characteristic polynomials, if \(\pi/\bar\pi\) were a root of unity then \((\pi+\bar\pi)^2/q=2+\pi/\bar\pi+\bar\pi/\pi\) would be a rational algebraic integer, contrary to the trace condition. Hence every positive power of \(\pi\) still generates the same quadratic field. A geometric isogeny descends to some finite field extension, where it induces an isomorphism on the rational \(\ell\)-adic Tate modules intertwining Frobenius (for \(\ell\ne q\)), a contradiction. This is an actual octuple at an original weighted q-colour, with no genus-one nonvertical carrier regardless of degree. It does not say that no higher-genus carrier exists or that such marked examples are abundant.

[Exact identities, small modular-polynomial specializations and actual q-fibre counts](../experiments/check_support_nonpure_score_genus_one_cut.py). The regression uses the published \(\Phi_2\) coefficient list in [Sutherland's Example 21.7](https://math.mit.edu/classes/18.783/2015/LectureNotes21.pdf#page=3), but the proof is uniform in all fixed levels \(N\).
