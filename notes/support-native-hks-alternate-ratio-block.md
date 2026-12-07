# Fixed old ratios give joint native H′ receivers and a genuine p^(3/4) alternate block

**Unrestricted scalar E8 OPEN.** Keep the genuine old \(p\mid t,C,a\) crossing and the same alternate physical \(H'\) as in the [complete mixed raw operator](https://github.com/Su-long-ai/math/blob/2d3c8940ea5f940730957b01844f7e974ccd57f6/notes/support-native-hks-alternate-mixed-gram.md). Fixing an *actual old target ratio* \(B\) makes the true target geometry a degree-four cover of one gap line. Both branches at infinity detect the relative \(H'\) unless a prescribed linear profile of the two true sources agrees. That profile has bounded state multiplicity. This yields an \(O(p^{3/4})\) mixed upper **per pair of old ratio bins**, sharper joint residue receivers, and a genuinely positive same-ratio stock at the corresponding original scale. The positive stock here is unsigned; it is not a lower for a nonprincipal mix.

## 1. Structure and two literal polar coefficients

Work at \(p>3\) in the same real \(p,C,a\) common box, with \(a(a-C)C\ne0\); as before \(C\) is the actual fixed exact crossed lag. A source \(E=(x,y;X,Y)\) and target \(F=(u,v;U,V)\) have first score \(a\), second \(a-C\) in the native field. Write \(B=(U-V)/(u-v)\). The literal alternate phase is
\[
 H'_E(F) =
 [f(x)-f(X)-f(u)+f(U)]
 \left[\frac{x-u}{(x-X)-(u-U)}+\frac{y-v}{(y-Y)-(v-V)}-1\right].
\tag{1}
\]
At fixed \(B\ne0\) put \(j=u-v\). A true target is read from \(j\ne0\) and the two midpoints
\[
 3(u+v)^2=4a/j-j^2-4\kappa,\qquad
 3(U+V)^2=4(a-C)/(Bj)-B^2 j^2-4\kappa.                         \tag{2}
\]
There are at most \(4p\) complete raw target states per ratio. Each of the two quadratic covers is geometrically nontrivial by the simple pole at \(j=0\). They are independent outside a bounded list of \(B\). Indeed for the quotient to be square in \(\overline{\mathbb F}_p(j)\), any chosen nonzero odd-multiplicity root \(\alpha_0\) of \(4a-j^3-4\kappa j\) must be a root of \(4(a-C)-B^3j^3-4\kappa B j\). Such a root exists since the polynomial is cubic with \(a\ne0\), and the last identity is a nonzero cubic in \(B\), yielding at most three exceptions. At every other \(B\) the full joint cover is geometrically integral and contains all four infinity branches.

At an infinity branch of (2) write
\[
 u=\alpha j+O(j^{-1}),\quad v=\beta j+O(j^{-1}),\quad
 U=\gamma Bj+O(j^{-1}),\quad V=\delta Bj+O(j^{-1}),
\]
where \((\alpha,\beta)\) and \((\gamma,\delta)\) each have the form
\[
 \left((\pm\sqrt{-1/3}+1)/2,\quad(\pm\sqrt{-1/3}-1)/2\right)
\]
with paired signs. In particular \(\alpha\beta=\gamma\delta=-1/3\), \(\alpha^3=\beta^3\), \(\gamma^3=\delta^3\), and \(\alpha^3/\gamma^3=\pm1\). All these branches are unramified at infinity, since the local squared functions in (2) have even pole orders with square leading constants over the algebraic closure. If \(B^6\ne1\), all the leading denominators below are nonzero. The leading order-three term of (1) is \(j^3\) times
\[
 (\gamma^3B^3-\alpha^3)
                    \frac{B^2-1}{3(\gamma B-\alpha)(\delta B-\beta)} .
\tag{3}
\]
Indeed the bracket at leading order is \(-\alpha/(\gamma B-\alpha)-\beta/(\delta B-\beta)-1\), whose numerator is \(\alpha\beta-B^2\gamma\delta\). Thus every component, even if the quadratic covers are not independent, has a genuine pole of order three. Each component dominates the \(j\)-line and has an infinity branch. Consequently for every genuinely given source \(E\), good \(B^6\ne1\), and any prescribed residue \(h_0\), the simultaneous full raw target fibre \((B,H'_E)=(B,h_0)\) has \(O(1)\) states, by bounded degree and the nonconstant function on each component. All standard alternate zeros (four raw gap zeros, two denominator zeros, \(C'=0\), and \(H'=0\)) at that fixed source and \(B\) likewise have \(O(1)\) states: the first six have a nonzero linear leading coefficient, \(C'\) has nonzero cubic leading coefficient, and \(H'\) has (3).

Consider next distinct references \(E,E_*\). Write \(r=x-x_*,s=y-y_*,R=X-X_*,S=Y-Y_*\). Their \(j^3\) coefficients cancel. The leading possible coefficient at \(j^2\) is
\[
 (\gamma^3B^3-\alpha^3)\left[
       \frac{\gamma B r-\alpha R}{(\gamma B-\alpha)^2}
      +\frac{\delta B s-\beta S}{(\delta B-\beta)^2}
                         \right].
\tag{4}
\]
To see it, the \(j^{-1}\) term of \((x-u)/((x-X)-(u-U))\) is
\(x/(\gamma B-\alpha)+\alpha(x-X)/(\gamma B-\alpha)^2\); the analogous term for \(y\) is identical with the second pair. All terms in \(f(U)-f(u)\) of order greater than zero that enter at leading rank are independent of the source. On each of the two equal-sign branches \((\gamma,\delta)=(\alpha,\beta)\), the bracket of (4), up to \((B-1)^{-2}\), is
\[
                    \frac{Br-R}{\alpha}+\frac{Bs-S}{\beta}.
\]
The two sign choices are independent linear forms in \((Br-R,Bs-S)\), since \(\alpha/\beta\) is a different primitive cube root in the two cases. Thus whenever the cover is integral, \(B^6\ne1\), and \((Br-R,Bs-S)\ne(0,0)\), some geometric branch gives a relative pole of order two. In particular the relative \(H'\)-value together with \(B\) fixes \(O(1)\) complete target states, except for a bounded list of \(B\) per distinct source pair (independent-cover exceptions, sixth roots, and at most a single \(B\) satisfying both linear equalities). This proof also works for pairs with the same raw horizontal difference, which were within the trivial exceptional cap in the earlier full-raw Gram.

## 2. Complete typed mixed ratio block

Fix the source ratio \(A\) and a target ratio \(B\) good in the above senses. For one fixed complete source \(E\), the exceptional sources \(E_*\) from (4) at this \(B\) satisfy
\[
             X_*-B x_*=X-Bx,\qquad Y_*-B y_*=Y-By .
\]
There are at most six of them. Indeed prescribe the two affine constants \(c,d\); after substituting \(X_*=Bx_*+c,\ Y_*=By_*+d\), subtract \(B^3\) times its first binary score equation from its second. The result has degree at most two, and its quadratic coefficients force \(c=d=0\) if it is identically a constant. If \(c=d=0\) and \(\kappa\ne0\), its linear part \(\kappa(B-B^3)(x_*-y_*)\) is nonzero. If \(\kappa=0\), the only compatible constant case would be \(a-C=B^3a\), in which (2) has the same two quadratic extensions and \(B\) was already excluded. Apply Bézout with the geometrically integral degree-three first chord curve.

Now use the genuine mixed kernel \(e_p(\xi_1H'+\xi_0H)\chi(Hks)\) of the earlier theorem, \(\xi_1\ne0\), on these complete two fixed ratio sets of size \(O(p)\). On the good target curve every nonexceptional pair has an order-two wild pole (4), so the compactly supported one-curve Gram entry is \(O(\sqrt p)\) by the same trace, conductor and [Weil II](https://archive.numdam.org/item/PMIHES_1980__52__137_0.pdf) argument. The finitely many exceptional pairs per source cost \(O(p)\) each. Hence the true block operator is \(O(p^{3/4})\). The old additive and old Mellin unilateral factors are harmless; additional verified bounded-degree tame rational Mellin factors are permitted as before, with dead chart components contributing zero. Arbitrary polynomial additive factors are **not** declared harmless here, since this pole is at infinity, unlike the finite simple pole of the complete-raw theorem.

Independently of fixing ratios, that earlier **finite** simple pole gives a useful positive receiver: for any whole true crossed source \(E\) and any given residue \(h\), \(H'_E(F)=h\) holds for only \(O(p)\) complete native target states. Freeze the first target chord; every good slice of the second is nonconstant by the same simple pole with just one reference, and finitely many bad slices cost \(O(p)\). For distinct source horizontal difference profiles, the same \(O(p)\) holds for every relative \(H'\) level. In particular a crossed-source-adaptive \(J\)-menu of \(H'\) residues costs
\[
                 O\!\left(p J\sum_C b_C m_C\right)
\]
on physical weights, with \(b_C\) the full raw-state cap of the earlier note. If \(b_C\le B_0^2 m_C/p^3\) it is \(O(B_0^2 JT/p^2)\), not merely the Fourier upper \(O(Tp^{-5/4})\). This is an actual receiver, not a claim that any such early menu is supplied.

## 3. Same-ratio absolute supply and typed upper at the old p

Assume the true raw cap \(b_C\le B_0^2 m_C/p^3\) on the same old prime and same original weights, after the paid \(p,C,a\) unit cuts, with \(B_0^2\le p^{1/4-\varepsilon}\). Each ratio fibre at a fixed \(C,a\) has at most \(4p\) raw states. Removing the bounded bad target ratios (and the same source ratios symmetrically) therefore costs \(O(p^2 b_C)=O(B_0^2m_C/p)\) actual row mass per C. Now bin the two symmetric real shores by the **same** \(a,A=B\) (old \(p\mid t\) plus old ratio equality). Cauchy over at most \(p^2\) genuine bins gives total absolute mass \(\gg T/p^2\) on the retained cohort. The live alternate chart conditions do not spoil this: Section 1 gives only \(O(1)\) bad raw target states per source in each matching ratio bin, which costs \(O(\sum_C b_Cm_C)=O(B_0^2T/p^3)\). Old \(1-AB\ne0\) is automatic since \(A=B\) and \(B^6\ne1\). Standard truly paid \(Ln^5\) repeat/zero-level exclusions are negligible with \(p=n^\beta\) small enough in terms of fixed excess \(\delta\). No unrestricted full-V liveness is claimed for this positive stock.

The corresponding signed absolute mass per fixed \(C,a,A=B\) is at most \(O(p^{3/4} b_C m_{C,a,A})\) by actual complete-state folding. Summing these genuinely matching blocks, not a coupled post-hoc label selection, yields
\[
                 O(B_0^2T p^{-9/4}).
\]
This is a real power saving relative to the same-ratio positive baseline \(T/p^2\), for the same actual alt \(H'\) mode and old Hks chart. There is still no theorem that the original positive stock forces a sufficiently large signed mode on those weights. An arbitrary relation of many ratio blocks, arbitrary pair masks, or a source-supplied menu depending on the unseen target is not covered by this matched-block argument.

[Exact regression](https://github.com/Su-long-ai/math/blob/920abaf635532904902c971f183b593fa1fcd04d/experiments/native-hks-alternate-ratio-block-check.js): 30 native cubic grids, 2,544 literal infinity branch checks, 378,420 relative equal-sign jet checks, 794,385 affine profile carrier tests, and 388,361 actual live \(H'\)-by-ratio evaluations. They verify the raw chart and coefficient statements, not a signed positive transfer.
