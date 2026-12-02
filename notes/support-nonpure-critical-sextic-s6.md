# Full arithmetic \(S_6\) on nonpure physical critical sextics outside a true power-small mask

**A non-abelian application of the true separated-front Gram transfer.** Fix \(\kappa\ne0\) and \(f(x)=x^3+\kappa x\). On the same actual eight-root scalar records as the original two-colour trace, the first physical switch's critical reciprocal sextic has arithmetic Galois group \(S_6\) except for a raw mask of size
\[
           O_\eta\!\left(M^\eta(n^5+n^{5/4}T^{3/4})\right).       \tag{1}
\]
Here \(T\) is the *full* original raw eighth moment, not the contribution of this mask. Consequently the original weighted excess \(T=n^{5+\delta+o(1)}\), \(M\le n^{O(1)}\), can discard all physically rational source branch overlaps and, more broadly, the failure of arithmetic \(S_6\) on either selected exact first source. This uses neither a prescribed branch value nor a low-degree carrier. It does **not** imply that the sextic is irreducible after reduction at the original divisor-selected q, or exclude a common branch root appearing only modulo q. Nor does it prove the full raw eighth moment.

## 1. The actual physical equation and elimination

Use literal roots \((X,Y,A,B)\) in the first true block with
\[
 \begin{split}
 S&=f(X)-f(Y)+f(A),\qquad t=S-f(B)\ne0,\\
 H&=X-Y+A-B,\quad C=(A-X)^2-(Y-X)^2-(B-X)^2,\\
 D&=(A-X)^3-(Y-X)^3-(B-X)^3 .
 \end{split}
\]
The physical finite source coordinate is \(W\), and \(r\) scales the original pair displacement. The actual switch is
\[
               (3W^2+\kappa)Hr+3WCr^2+Dr^3=t .
\]
Use the fixed nonzero gates \(H C D t\ne0\); their exact zero loci cost \(M^{o(1)}n^5\) over the scalar eight-tuples. Indeed each is a nonzero fixed bounded-degree four-root polynomial, so it has \(O(n^3)\) grid hits; choose a literal opposite chord in \(n^2\) ways and finish the remaining one at a nonzero binary score (zero designated chords are paid by the usual four/sixth-moment deletion).

At finite critical source the cubic in \(r\) has a repeated root \(r\ne0\). Eliminating the coefficient \((3W^2+\kappa)H\) from the equation and its derivative gives \(t+3WCr^2+2Dr^3=0\). Thus \(s=1/r\) satisfies
\[
 \begin{split}
 W&=-\frac{t s^3+2D}{3Cs},\\
 P_B(s)&=Ht^2s^6+(4HD-6C^2)t s^3+3\kappa HC^2s^2+D(4HD-3C^2)=0 .
 \end{split}                                                    \tag{2}
\]
Conversely a nonzero root of (2), under these gates, gives the finite critical source by the displayed formula, since the algebraic elimination used only reversible divisions. The cubic in r cannot have two distinct repeated roots, since \(D\ne0\). Thus for any fixed physical branch W, the algebraic s over \(\mathbb Q(W)\) is unique, including in the triple-root case, and is rational over that field. Away also from the nonzero gate \(4HD-3C^2\ne0\), all roots \(s\) are nonzero. The splitting fields on the sextic's roots and on its six literal W values agree, and \(\mathbb Q(s)=\mathbb Q(W)\) for each one. This matters: the coordinate is the physical source W, not the pure-cube quotient \(W^3\).

Before the Gram step cut the exact discriminant-zero locus \(\operatorname{disc}_s P_B=0\) by the same grid argument; its polynomial is nonzero by the example below. No point at infinity is being asserted rational or irrational.

## 2. Uniform generic geometric \(S_6\), with a three-root sign witness

For this section fix the true front \((X,Y,A)\) and view the literal rear endpoint B as a function-field variable. First take \(\kappa=1\), \(X=1,\ Y=2,\ A=7\). The following exact finite field calculations are checked in the attached program:
* Modulo 103 at \(B=11\) the sextic is separable irreducible; at \(B=0\) it is separable of type \((1,5)\). Thus the characteristic-zero arithmetic group over \(\mathbb Q(B)\) contains a 6-cycle (hence is transitive) and a 5-cycle (hence is primitive: the only nontrivial block sizes of a transitive degree-six action are 2 and 3, whose wreath products have no element of order 5). The passage is unramified specialization at literal B and the usual Frobenius factorization at the good reduction prime of that specialization.
* The cubic \(D(B)=(A-X)^3-(Y-X)^3-(B-X)^3\) has roots \(61,65,83\) mod 103. They are simple, \(H,C,t\) are units there, and \(P_B(s)/s^2\) at each root is a separable quartic with nonzero constant. The same resultant nonvanishings hold over characteristic zero. At each corresponding point over the geometric B-line, the constant term of \(P_B(s)\) vanishes to order one (\(4HD-3C^2=-3C^2\) there) and \(s=0\) is an exact double root, all others simple. In completed local coordinates the quadratic factor near s=0 has its constant term of valuation one and its linear term of positive valuation. Its two roots exchange under the tame quadratic inertia. Thus there is an actual geometric transposition at each D root.

A primitive subgroup containing a transposition is \(S_6\): the conjugates of that transposition form an invariant graph on six vertices, connected by primitivity, whose edge transpositions generate \(S_6\). The geometric group is normal in the arithmetic group and contains a transposition, so for this fixed sample it too is \(S_6\).

Over the full generic family of three fronts in characteristic zero, the splitting cover on the complement of leading/discriminant loci contains the monodromy of this fixed front by functoriality of the finite étale ordered-root cover along its B-line. Thus the group over \(\overline{\mathbb Q}(X,Y,A)(B)\) is \(S_6\). The geometric group at the generic front, over the algebraic closure of its constant field \(\overline{\mathbb Q}(X,Y,A)\), is normal in it and has those same horizontal simple transpositions on D, by the same nonzero resultant. It is \(S_6\) too. This separates total-family monodromy from geometric monodromy in the B coordinate.

There is a fixed nonzero integer polynomial \(E_1(X,Y,A)\) whose nonvanishing gives the corresponding \(S_6\) geometric group over the B-line both in characteristic zero and in all large residue characteristics at which that evaluation is a unit. Here are details ensuring a polynomial, not a new geometry assumption. Choose six fixed integer coefficients so that the \(6!\) linear combinations of the ordered generic roots are distinct. The usual product over those combinations gives an ordered-root resolvent in \((B,L)\), after clearing denominators and removing B-content over the generic front field. It is absolutely irreducible as a two-variable polynomial at the generic front, because the geometric group is \(S_6\), and has \(L\)-degree \(6!\). Include a nonzero coefficient witnessing that degree, a coefficient preserving its total degree, and denominator certificates for the generic identity. Reducible homogeneous forms of fixed degree form a closed set in coefficient projective space: they are the finite union of the images of the multiplication maps from pairs of projective coefficient spaces, which are proper. Apply a nonzero integer certificate for avoiding that closed set to the form homogenized in \((B,L)\); under the retained degree it gives geometric irreducibility after each stated specialization. As the resolvent is still the product attached to all orderings and its \(L\)-degree remains \(6!\), this forces the geometrically acting group to have at least \(6!\) elements, hence to be all of \(S_6\). Include also the horizontal D-root simple-transposition resultants above (nonzero at the checked sample). All degrees and coefficients of these certificates are fixed. This argument can equivalently be implemented with finite Noether irreducibility forms; constructing every coefficient explicitly is unnecessary for the bound.

For every \(\kappa\ne0\), put \(\lambda^2=\kappa\) over an algebraic closure, scale \(X,Y,A,B=\lambda(\widetilde X,\widetilde Y,\widetilde A,\widetilde B)\), and divide (2) by \(\lambda^7\). It is exactly the \(\kappa=1\) sextic, in the same reciprocal variable s. Multiplying the two conjugate scaled witnesses \(E_1(\pm (X,Y,A)/\lambda)\) and clearing powers of \(\lambda\) gives a nonzero polynomial witness for every fixed \(\kappa\ne0\); also exclude characteristics dividing the fixed \(\kappa\) and small constants. Thus no nonzero fixed \(\kappa\) is an excluded vertical family. The exact front-certificate zero set costs \(n^5M^{o(1)}\): choose \(O(n^2)\) grid hits for the three true front roots, the opposite actual chord in \(n^2\) choices, and the literal back endpoint in \(n\), then use the nonzero fixed-score divisor bound. For good literal rows the nonunit reductions are at most \(O(\log M/\log X_0)\) primes on a bank at \(X_0\), since the evaluated witnesses have polynomial height.

## 3. Pair separation of true rows by their sign field

At a good literal front \(U=(X,Y,A)\), let \(\mathfrak D_U(B)\) denote the monic squarefree odd part of \(\Delta_U(B)=\operatorname{disc}_s P_B\) over \(\mathbb Q[B]\), i.e. the product of monic irreducible factors of odd multiplicity. The polynomial factors and normalization denominators all have polynomial height: use the bounded-degree integer factor height bound after removing content. With the corresponding finite row certificate the same odd part, including its squarefreeness, survives reduction. It determines the geometric sign quadratic field, since the nonsquare constant factor is immaterial over an algebraic closure. As each of the three simple roots of the literal D cubic has transposition inertia, their finite valuation in the discriminant is odd. In particular \(D(B)\) divides \(\mathfrak D_U(B)\) up to its sign.

Suppose two exact literal fronts in the **same** cell of §4 have equal monic \(\mathfrak D_U\). Each possible \(D\) is one of the boundedly many degree-three monic divisors (up to sign) of this one polynomial. Its \(B^2\) coefficient recovers the literal X, since \(D=(A-X)^3-(Y-X)^3-(B-X)^3\). At fixed X the cell fixes \(f(A)-f(Y)=S-f(X)\), a nonzero true score after omitting the cross-sign zero relation \(f(A)=f(Y)\). The latter costs \(n^5M^{o(1)}\) globally by the same cancelled-score argument (even off the monotone tail each cubic value has at most three preimages). The retained nonzero score has divisor-many actual completions \(A,Y\). Thus equal sign labels account for at most \(FM^{o(1)}\) ordered pairs of true fronts. For unequal sign labels, a nonzero difference of cleared rational coefficients witnesses their distinction for all except \(O(\log M/\log X_0)\) of the bank primes, in addition to the two row exclusions. This uses exact rows, not all formal modular fronts.

For either good row over \(\mathbb F_\ell\) its arithmetic splitting group equals its geometric \(S_6\). At a good prime for two distinct sign labels, their two geometric splitting fields over \(\overline{\mathbb F_\ell}(B)\) are linearly disjoint. Indeed a common quotient of the two \(S_6\)'s is trivial, \(C_2\), or \(S_6\), by the normal subgroup structure of \(S_6\) (the simple alternating subgroup \(A_6\) and its sign quotient). Any nontrivial common extension would in particular identify the two sign quadratic subfields. Hence the pair geometric group is \(S_6\times S_6\), and since the arithmetic pair group embeds there already it is equal and regular. No need to identify the full respective branch divisors pairwise: their unequal sign fields suffice.

## 4. Fresh-probe mixing, the raw bound, and the actual p/q transfer

Use the very same true cells and back histograms as in [the separated polynomial-row transfer](support-fricke-class-mixing.md): fix literal \(c,d\) of the opposite chord and this exact \(S\), front \(U=(X,Y,A)\), back \(V=(B,v,s_0)\) with \(f(B)-f(v)+f(s_0)=S-f(c)+f(d)\), where \(s_0\) is the last literal root, not the reciprocal critical variable. Its ambient true sizes \(F,G\) obey \(\sum FG\le T,\ \sum F,\sum G\le n^5\), and each literal B has a divisor-sized back fibre. Remove actual exact gates and known cancellations as above. For a conjugacy class \(\mathcal C\subset S_6\), take the centered bounded class function
\[
              \varphi_{\mathcal C}(g)=1_{g\notin\mathcal C}-(1-|\mathcal C|/720)
\]
on good finite probe specializations \(B\bmod\ell\) of the row cover, and set it to zero at all bad ones (ramified points, leading coefficient drop, row-excluded primes). In the pair of geometrically disjoint row covers, the mean of the product function is zero. The elementary finite-field Chebotarev estimate for curve covers gives
\[
 \left|\sum_{B\bmod\ell}\varphi_{\mathcal C}(\mathrm{Fr}_{U,B})
                    \varphi_{\mathcal C}(\mathrm{Fr}_{U',B})\right|
               \ll \sqrt{\ell}.
\]
To see the uniformity, the curve cover is tame for the retained large primes: degree is at most \(720^2\) and the number of branch/bad points is bounded by degrees of the two actual sextic discriminants and leading coefficients. The smooth projective cover and its constant-field Frobenius twists have bounded genus by Riemann–Hurwitz. For each conjugacy class in the fixed product group, twist by a representative, apply the Hasse–Weil bound to its rational points, remove boundedly many branch fibres, and divide by the centralizer size. The count has main term \((|\mathcal C_1||\mathcal C_2|/720^2)\ell\) and \(O(\sqrt\ell)\) error, with uniform constants. This is the curve, finite-monodromy class-function estimate in [Kowalski's primary large-sieve paper, Proposition 5.1 proof](https://people.math.ethz.ch/~kowalski/large-sieve-monodromy.pdf), or directly the twisting argument with [Weil's curve point-count theorem](https://www.ams.org/journals/bull/1949-55-05/S0002-9904-1949-09219-4/). It is not arithmetic prime distribution for a specialized number field, which is unnecessary.

For exact thick pairs use the bound \(\ell\) instead. CRT for two probes, Cauchy in the true B residue histogram, and averaging over polynomial-height exceptional primes give exactly
\[
 \mathbb E_{\ell\ne\ell'}|\mathbb E_{U,V}(\varphi_\ell\varphi_{\ell'})|
 \ll_\eta M^\eta\left[(G^{-1}+X_0^{-2})(X_0+X_0^2/F)\right]^{1/2}
\]
as in the linked transfer: the proof only needs a bounded test and the displayed off-diagonal one-prime square-root estimate, not a quadratic character. No arithmetic independence of actual opposite chords is inferred.

For a *literal* specialization at \((U,B)\) whose exact arithmetic group is some proper subgroup \(\mathcal H<S_6\), at least one conjugacy class \(\mathcal C_{\mathcal H}\) misses all conjugates of \(\mathcal H\). Indeed the transitive action on \(S_6/\mathcal H\) has average one fixed coset, and its identity has more than one, so some element fixes none. At each fresh prime where that literal sextic is separable and its leading coefficient is a unit, its Frobenius factorization type comes from its subgroup \(\mathcal H\). The test attached to \(\mathcal C_{\mathcal H}\) is therefore the fixed positive constant \(|\mathcal C_{\mathcal H}|/720\), except for the subpower bank primes dividing the actual evaluated discriminant, coefficient, or other nonzero row factors. Thus for that actual atom its mean over the bank is bounded away from zero. Bounding the number of such atoms by the ambient second moment of the mean, then using \(\sum F,\sum G\le n^5\) as in the linked argument gives
\[
 O_\eta\!\left(M^\eta[n^5+
        \sqrt{X_0} n^{5/2}\sqrt T+ X_0 n^5+T/\sqrt{X_0}]\right)
\]
for each class. The union over classes has fixed size. Choose \(X_0\asymp (T/n^5)^{1/2}\), or use the trivial raw bound if \(X_0\) is at most a large multiple of \(\log M\). This proves (1). On the original positive marked rectangle every physical pair summed over its possible marks has weight \(\ll W_0=P^2Q^2/n^{12}\); apply this only to the resulting raw count. Neither p nor original switched q is a probe, and neither is replaced, and the four pads and exterior normalization are unchanged.

In particular outside this power-small mask each true nonpure first physical finite branch has degree six over \(\mathbb Q\). An *exact* common finite branch of two such covers forces equality of the two complete unordered source branch supports (its single common minimal polynomial of degree six already contains all six). A match merely over a residue field does not force that, and selected q can obey arbitrary divisor-driven specialization effects. The original problem still requires paying all non-matching or purely modular intersections / disjoint supports; these arguments do not extend to that residue selector without further evidence.

[Exact BigInt regression](../experiments/check_support_nonpure_critical_sextic.js) checks the mod‑103 fixed-row witness and all three independent D=0 specializations and verifies the characteristic-zero reciprocal critical identity on a genuine eight-root nonpure record: \(\kappa=3\), first block \((1,5,3,7)\), opposite \((2,18,31,29)\), \(t=-464\), actual native \(p=29\) and switched \(q=239\), literal \(W=-7,r=1\). This small example belongs to the exceptional specialization mask and is not an empirical stand-in for its asymptotic bound.


## 5. The critical fields of the TWO actual opposite blocks are independent

There is a stronger comparison on the original pair, beyond each row being arithmetic \(S_6\). Use the exact same reslicing of §4. The first literal block is \((X,Y,A,B)\) and the other is \((c,d,v,s_0)\), both at the same exact t. Let \(\Delta_1(U,B)\ne0,\Delta_2(c,d,V)\ne0\) be their evaluated sextic discriminants on an actual atom, excluding the same grid-paid singular cases. Outside the already power-small masks where either arithmetic group is proper, if their two **number-field** Galois closures have a nontrivial intersection, their sign quadratic fields coincide. This is the same \(S_6\) quotient argument over \(\mathbb Q\): any nontrivial common quotient is \(C_2\) or \(S_6\), and both retain the unique sign quotient. Thus the actual product \(\Delta_1\Delta_2\) is an exact nonzero square.

Test this necessary condition at fresh primes by
\[
                 \chi_\ell(\Delta_1(U,B))\,
                 \chi_\ell(\Delta_2(c,d,V)).
\]
The second factor is genuinely one-sided after fixing \((c,d,S)\): it depends only on the actual back **tuple** \((B,v,s_0)\), with no assumption it is determined by its literal B alone. It can thus be put into the signed histogram with absolute values bounded by the original true \(G_m\). The first row functions are \(\Delta_U(B)\) from §3. Their product is not a square over the geometric probe field for unequal normalized sign polynomials at good primes, with exactly the same polynomial-height distinction and \(FM^{o(1)}\) thick exact-pair bound. Weil's quadratic estimate in the separated polynomial-row transfer applies. A true square product predicts all the good probe values \(+1\), because the omitted primes divide actual nonzero polynomial-height row or atom integers. The same optimized raw estimate (1) therefore bounds the sign-coincidence mask. On its complement the two literal nonpure critical splitting fields are linearly disjoint over \(\mathbb Q\), with direct-product group \(S_6\times S_6\).

In particular, sharing any one exact algebraic finite critical value is power-small in the full true original population, without assigning an exact value beforehand. This does not imply independence of their discriminant signs at the original specially selected q or forbid intersections formed only after reduction. Finite arithmetic S6 independently across the literal pair, geometric S6 independently across two distinct front covers in the auxiliary B-line, and coincident residue branches at q are three distinct assertions.
