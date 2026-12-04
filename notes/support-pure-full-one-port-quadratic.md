# The full literal pure one-port quadratic sign: seven-puncture transport

Let \(f(x)=x^3\), \(Q(u,v)=u^2+uv+v^2\), and for the chord source \((x,y)\) and target \((u,v)\) put
\[
 U=u^3-x^3,\qquad N=(x-y)Q(u,v)-(u-v)Q(x,y),\qquad
 D=(u-x)Q(v,y)-(v-y)Q(u,x).
\]
Let \(\chi\) be the old field's quadratic character. On the pure \(\mathbb F_p^\times\) raw chord domain after excluding \(O(1)\) native ratios \(y/x\) and similarly for the opposite shore, one has
\[
                    \|\,\chi(U N/D)\,\|_{2\to2}\ll p^{5/4},                \tag{1}
\]
where we extend by \(\chi(UND)=0\) off the live charts. This strengthens the single-denominator and \(U/D\) conclusions in [the previous radial Mellin note](https://github.com/Su-long-ai/math/blob/c5941a328a97ba57f543ed6eb936669ec46f68dd/notes/support-pure-denominator-quadratic-mellin.md). It still measures **one port**, not the product of both old horizontal ports on the same fixed-level edge. Neither nonpure cubics, arbitrary multiplicative characters, nor the scalar eighth moment follow.

## 1. Exact radial pencil and genuine branch certificates

Put \((x,y)=b(1,z)\), \((u,v)=bh(1,w)\), and write \(D=b^3P_{z,w}(h)\), where
\[
 P_{z,w}(h)=w(w-1)h^3-(1+w)(w-z)h^2-(1+z)(w-z)h-z(z-1).
\]
Write \(U/b^3=J(h)=h^3-1\), and \(N/b^2=h(Ah-B)\) where
\[
 A=(1-z)(1+w+w^2),\qquad B=(1-w)(1+z+z^2).
\]
Since the combined degree is eight, (1) splits unitarily into radial Mellin blocks indexed by \(\psi\), on the ratio variables \(z,w\), with entries
\[
        \sum_{h\ne0}\theta(h)\chi\big(J(h)P_{z,w}(h)(Ah-B)\big),
                          \qquad \theta=\psi\chi .                        \tag{2}
\]
At a smooth base value the seven finite nonzero roots (three \(P\), three \(J\), one \(Ah-B\)) all carry the quadratic local character. The two other punctures, \(0,\infty\), carry \(\theta,\theta^{-1}\chi\) respectively. The pure cohomology in (2) therefore has rank seven in general and rank six if either auxiliary puncture has trivial character (\(\theta=1\) or \(\chi\)). In those latter cases the sum differs from the pure trace by a boundary term of absolute size at most one. All these systems are the proper smooth cyclic-cover \(H^1\) eigenspaces over the open base and are pure of weight one and geometrically semisimple.

Let \(\omega,\omega^2\) denote the two primitive cube roots over the geometric field. The possible shared, constant base punctures are \(0,1,\omega,\omega^2,\infty\). All further branch values are among zeros of:
* \(\operatorname{disc}_h(P)\), which has no horizontal constant factor by the two coprime specializations of the previous note;
* \(P_{z,w}(\alpha)\) for \(\alpha^3=1\), with \(P_{z,w}(1)=-3(w-z)\) and \(P_{z,w}(\alpha)=(w-z)(1-\alpha^2)(w-\alpha z)\) for \(\alpha\ne1\);
* \(\alpha A-B\) for \(\alpha^3=1\), whose \(z^2\) coefficient is \(-(1-w)\);
* \(P_{z,w}(B/A)\), where the exact identity
\[
                    D+N=((x-y)-(u-v))(u-y)(v-x)                            \tag{3}
\]
shows these zeros are exactly the possible equalities \(h_N(1-w)=1-z\), \(h_N=z\), \(w h_N=1\), \(h_N=B/A\). The first reduces to \(w=z\) or \(wz=1\) (use \(Q(1,z)/(1-z)^2=1+3z/(1-z)^2\)); in the second the constant \(z\)-coefficient after clearing \(A\) is \(-(1-w)\); in the third the quadratic \(z\)-coefficient is \(-w(1-w)\). Thus none has a constant \(w\) branch outside the stated universal punctures.

In particular for each good \(z\), only \(O(1)\) ratios \(z'\) share any nonuniversal branch value. There are boundedly many additional bad ratios in the following local assertions. Their nonvanishing can be transferred from the exact modular certificate \(p=109,z=2\), whose two primitive cube roots are \(45,63\):
\[
\begin{array}{c|c}
 w&\text{only collision}\\ \hline
 90 & P \text{ with }J\text{ at }45\\
 17 & P \text{ with }J\text{ at }63\\
 4  & Ah-B \text{ with }J\text{ at }1\\
 13,\ 83 & Ah-B \text{ with }J\text{ at }63\\
 11 & \text{two }P\text{ roots, with }\partial_w\operatorname{disc}_h(P)=72 .
\end{array}
\]
The first four named collision types are transverse; the regression establishes that no other collision occurs there. The first two slopes are \(w=\alpha z\); the third is \(w=1-3/(1-z)\); the fourth comes from roots of \(\alpha A-B=0\), both good in the certificate. Thus these assertions over the parameter field follow by specialization, or after a resultant/norm in \(\mathbb Q(\omega)\) in the fourth assertion. For the last assertion it suffices that the discriminant not divide the product of other collision factors, certified by the explicit simple root \(w=11\). Removing exceptional zero resultant/remainder coefficient values of \(z\) costs boundedly many ratios, and all excluded characteristics constitute a fixed finite set.

The three \(P\) roots are transitive over the geometric \(w\)-line. Indeed \(D\) is the equation equating the two degree-two rational maps \(\mathscr B_1(u)\), \(\mathscr B_z(v)\), where \(\mathscr B_x(u)=u+2x+3x^2/(u-x)\). Their branch-value pairs \(x(3\pm2\sqrt3)\) are disjoint outside finitely many ratios \(z\). The two quadratic extensions of the common rational field are therefore linearly disjoint and the resulting cubic is absolutely irreducible; the cleared denominator lines \(u=1,v=z\) are not components, as direct substitution into \(D\) shows. Passing to \(w=v/u\) gives the claimed transitivity. Conjugating the isolated \(P\)-pair collision by base monodromy therefore connects all three \(P\) roots (a nonempty transitive-invariant graph on three vertices is connected). The other named collisions connect the two primitive \(J\) roots to that cluster, the \(Ah-B\) root to one of them, and the \(J\) root \(1\) to \(Ah-B\). This gives a **connected seven-vertex graph of transported double-quadratic collisions**. No statement about the positions or winding of the transporting paths is needed.

## 2. The mod-two endpoint and support argument for common constituents

Use \(\ell=2\ne p\), and a finite extension of the coefficient field containing the finite character values. Work on the geometric prime-to-\(p\) fundamental group of the punctured radial sphere. The rank-one cocycle calculation really factors through it: modulo every power of the coefficient maximal ideal a crossed homomorphism takes values in the semidirect product of a finite 2-group by the finite character image of order prime to \(p\). The usual all-meridian presentation has one product relation. If \(c\) is a cocycle with local-system character \(\rho\), the value on a conjugated meridian is
\[
                  c(g\gamma g^{-1})=(1-\rho(\gamma))c(g)+\rho(g)c(\gamma).
                                                                            \tag{4}
\]
The same endpoint statement holds if a prime-to-\(p\) meridian generator is changed by a unit power: at a quadratic puncture that power is odd and leaves its coordinate a unit multiple after reduction at 2. Coboundaries vanish on any loop with \(\rho\)-value 1.

For the local actions, [Hasson–Yelton, Theorems 1.2 and 2.3, Proposition 4.4](https://arxiv.org/pdf/1707.00649) identify the prime-to-\(p\) Galois action over a strictly henselian trait with the Dehn multi-twist specified by intersection orders of split marked sections. Our traits are \(k[[t]]\) with algebraically closed \(k\), after a tame finite extension if needed to split the cubic roots. A marked basepoint out of all clusters with unit Kummer value may be sent to infinity by an integral coordinate change. This is the pointed comparison, and the Kummer scalar at this basepoint is trivial. In meridians adapted to disjoint clusters a full twist conjugates each affected group of meridians by its cluster boundary \(g_C\) (or its inverse) and leaves the others alone. A simple discriminant collision needs the tame quadratic splitting; preserving a constituent at the original inertia preserves it under that power too. Other collisions needed from the certificate are first order.

For a double-quadratic cluster \(\rho(g_C)=1\). A class fixed by its twist must satisfy \(c(g_C)=0\): in a meridian presentation adapted to the cluster the change is \(2c(g_C)\), up to sign, on the two affected meridians and zero on the others, and it cannot be a nonzero coboundary because at least one untouched quadratic puncture is present. Upon transport to *any* fixed generic meridian presentation and reduction modulo the maximal ideal above 2, (4) makes this equation supported on exactly its two quadratic endpoints, with unit coefficients. Six edges of a spanning tree from section 1 give six independent equations: strip the leaves in the reduced tree matrix. They are independent of the single full product relation of all the meridians, because that relation has unit coefficients at the two auxiliary punctures and the tree equations have zero coefficients there. This proves independence over the original coefficient field as well. In the rank-six parabolic cases, add the equation \(c(\gamma)=0\) at the one unramified auxiliary puncture; the product relation still has a unit coefficient at the other auxiliary puncture. Thus in those cases no class is fixed by all six transported twists.

For two good \(z,z'\) with disjoint moving branch sets, any common constituent is unramified at all the moving branch values of either, hence fixed by the six twists and their transports. For \(\theta\notin\{1,\chi\}\), the preceding codimension bound shows such a constituent can only be a line. We now show that this line would be the trivial character, not an unspecified ramified twist.

At the five universal punctures, all nontrivial inertia eigenspaces, if present, are supported on the following disjoint clusters, each containing at most one auxiliary puncture. At \(w=0\) the single \(P\) root going to \(\infty\) clusters with \(\infty\). At \(w=1\) the same type of cluster at \(\infty\) is joined by an independent cluster at 0 containing the \(Ah-B\) root (which tends linearly to zero). At either primitive \(w\) the \(Ah-B\) root goes simply to \(\infty\). At \(w=\infty\), put \(t=1/w\): the chart \(h=tH\) has two \(P\) roots from \(-H^2-(1+z)H-z(z-1)\), the \(Ah-B\) root tends to \(H=-Q(1,z)/(1-z)\), and these three roots cluster with 0. The three finite scaled roots are distinct and nonzero off a bounded \(z\)-set (the certificate verifies the extra \(N\) test at \(z=2\)). Also one outer \(P\) root meets \(J\)'s root 1 transversely, since \(t^2P(1)=-3t+3zt^2\). This latter disjoint cluster consists just of two quadratic punctures and has only trivial eigenvalues. All other finite auxiliary coincidences at these five values are avoided by boundedly many extra \(z\) exclusions; their unit specializations are recorded in the certificate. The Kummer scalar outside the indicated clusters is 1: at finite \(w\) choose a fixed radial basepoint where all reductions are units, and at \(w=\infty\) the product \(JP(Ah-B)\) at a generic fixed \(h\) has the even parameter exponent \(-4\). Thus no additional scalar multiplies the cluster actions in (4).

Suppose a line fixed by the finite transported twists had an eigenvalue \(\lambda\ne1\) at a universal inertia generator \(T\). Represent a vector on it by the cocycle \((T-1)c/(\lambda-1)\). In an adapted all-meridian presentation this cocycle is supported only on the clusters just listed, and its value on each cluster boundary is zero because that boundary is fixed by its conjugating twist. For \(\lambda\ne1\) the same assertion is valid for an inversely oriented local generator. Normalize by a field scalar so the cocycle values are integral and one is a unit. As each cluster has at most one auxiliary puncture, its zero boundary equation (all coefficients units) implies there must be a unit coordinate among its quadratic endpoints if any coordinate in that cluster is a unit. At least one of the seven quadratic punctures lies outside every affected cluster and hence has coordinate zero. But the mod-two transported tree equations from (4) force the seven quadratic coordinates to be either all zero or all nonzero after reduction, regardless of presentation. This is a contradiction. Therefore the hypothetical common line has eigenvalue 1 at all universal punctures too; it is trivial since \(\mathbb P^1\) has no nontrivial unramified geometric rank-one system. This support argument covers characters of arbitrarily large two-power order; it does not replace them by their reduction at 2.

Tameness also at the other finite branch values follows by splitting the cubic roots (degree dividing six prime to \(p\)) and separating the marked-section clusters in the Kummer model. Thus all sheaf conductors in the subsequent Gram estimate are bounded; no varying character order enters a ramification bound.

## 3. Excluding a constant constituent in the actual rank-seven system

On the affine target plane with \(u\ne0\) and \(U N D\ne0\), let \(\mathcal L=\mathcal L_\psi(u)\otimes\mathcal L_\chi(U N D)\). Project to \(u\). The two polynomials \(D(1,z;u,v)\), \(N(1,z;u,v)\) are quadratics in \(v\) with leading coefficients \(u-1,\ 1-z\). The generic proper double cover of the resulting separable quartic has genus one and nonconstant \(j\). Indeed at \(u=z\), (3) gives \(D=-N\) and
\[
                  N(1,z;z,v)=(1-z)v^2+(1+2z)v-z-2z^3 .
\]
Its two distinct roots are not \(1,2z-1\), off finitely many \(z\); at \(z=2\) the quadratic is \(-v^2+5v-18\) with discriminant \(-47\) and nonzero values at \(1,3\). The two cross pairs of roots separate transversely when \(u-z\) varies, by (3), and the leading coefficients remain units at this degeneration. The cross-ratio of the four generic roots then tends to 0 in an ordering with the two pairs adjacent, so \(j\) has a pole. In particular the pure rank-two proper cohomology is geometrically irreducible, by [Igusa's theorem as proved in Bandini–Longhi–Vigni, Theorems 1.3–1.4](https://arxiv.org/pdf/0804.1425) applied to the Jacobian. Its one-dimensional Kummer twist has no constant quotient either.

The only other generic part of \(R^1_!\) comes from the two infinity points of this affine quartic cover. Its anti-invariant part is the Kummer character of \((u-1)(1-z)\); the removed branch points contribute no anti-invariants. With the factors independent of \(v\), the generic line is
\[
                  \chi(1-z)\chi(u^2+u+1)\psi(u),
\]
geometrically nontrivial at the primitive cube roots. This also holds for the dual sheaf, with the inverse \(\psi\). Generic \(R^2_!\) is zero; its special support is punctual. Therefore \(H_c^3\) of the total affine open with dual coefficients is zero by compactly supported Leray and curve duality: \(H_c^2\) of the generic \(R^1_!\) vanishes for lack of a constant quotient, and \(H_c^1\) of the punctual \(R^2_!\) vanishes. Surface duality yields \(H^1(X,\mathcal L)=0\).

Delete the finitely many bad radial lines to get the smooth radial parameter open, and apply Gysin. The removed pieces are smooth disjoint divisors because \(u=0\) was excluded, and their possible \(H^0\)'s after Tate \((-1)\) are pure of weight two after a finite constant-field extension. Thus \(H^1\) of the radial total open has no weight-one part. A trivial geometric constituent of the pure radial eigensheaf would give a weight-one invariant there by the radial Leray sequence (\(R^0=0\), proper-parabolic \(H^1\) injects into ordinary radial \(H^1\)). This is impossible. The Gysin weight argument does not assume all removed exceptional lines have nontrivial local coefficients.

We have now excluded every common geometric constituent for two ratios with disjoint moving branch values, including the special \(\theta\)'s and the possible rank-one residue in the generic case.

## 4. Operator, physical normalization, limits

For native \(w\) outside the universally excluded values, the polynomial in \(\chi\) in (2) has odd degree seven and nonzero constant at all retained \(z,w\). Some finite nonzero root therefore has odd multiplicity; the one-variable square-root estimate holds with bounded conductor, including at accidental collision points. There is no large \(\psi\)-block diagonal exception needed for this combined port. The pure weights and vanishing of common constituents give \(O(p^{3/2})\) for the unnormalized off-diagonal Gram entry, by the same tame Euler–Poincaré plus [Weil II](https://publications.ias.edu/sites/default/files/Number40.pdf) argument as the previous note. There are only \(O(1)\) collision partners \(z'\) per \(z\), giving \(O(p^2)\) each. The bounded boundary corrections in special \(\theta\) cases have operator norm \(O(p)\). The radial block Gram has absolute row sum \(O(p^{5/2})\); taking square roots and the maximum over radial characters proves (1).

On a real fixed exact \(t\) old \(p\)-roster each physical upper chord or each physical lower chord lifts to at most \(M^{o(1)}\) rows, because the true complementary nonzero score is fixed. Old raw injection gives the same native feature multiplicity. Removing a bounded list of forbidden ratios costs at most \(M^{o(1)} n\) true rows per \((p,t)\), by exposing the physical head and using its native mate then the exact score. For sign patterns, the individual \(U,N,D\) zeros each cost at most \(M^{o(1)} n\) opposite rows per first row: \(U\) fixes one of at most three heads before a free mate; for \(N\) or \(D\) one fixes a target head and obtains a nonzero at-most-quadratic in the mate (the equal-head case of \(D\) is nonzero linear). Thus on the unchanged true auxiliary one-key bin of size \(b\), product-comparable old weights and a rank-\(R\) auxiliary test, the relative error for this **full literal one-port** sign is \(O(M^{o(1)}p^{5/4}\sqrt R/b)\). As in the [older simple-pattern lemma](https://github.com/Su-long-ai/math/blob/938b00cf35c69563b201de8db28c20268da31820/notes/original-small-state-statistical-conductor-boundary.md), one may prescribe this sign on each of finitely many simple edges, with just one chosen port on each edge. In particular the rank \(q^2\) small-state case has power saving on sufficiently wide fixed-excess dyads with \((5/4)(1+\beta)+2\sigma+\varepsilon<1+\delta\). Arbitrary static physical pair masks need separate loss accounting and are not claimed to preserve the spectral norm.

The product of both literal horizontal port characters **on the same old edge** is still a different problem. Unary vertical gauges do not pay that product. This result does not force a scalar-to-signed source for the full checkerboard and does not prove the main theorem.

[Finite exact regression](../experiments/support-pure-full-one-port-quadratic.js) checks all listed collision admissions at the certificate prime, the cluster and affine-quartic gates, and 14,641 substitutions of the literal identity (3). It is not used as a substitute for the cohomology or global operator proof.
