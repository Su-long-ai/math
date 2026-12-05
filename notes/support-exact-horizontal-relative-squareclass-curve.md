# Exact horizontal slope does not factor the native crossing squareclasses

Use the literal same-level directed quartet chart of the [original multivalued prime-packet receiver](https://github.com/Su-long-ai/math/blob/c6a1f54821cc8c85823be297de27c5b036685d00/notes/support-native-multivalue-crt.md). Two actually known rational relative labels still do not algebraically determine any of the 64 crossing squareclass modes. Conversely those very labels give a natural genuine conditional complete-curve estimate, even for arbitrary character orders. This is a statement on the true fixed-source target variety and its completed prime-field curves. It does not supply a short squareclass menu on integer points, a second native mark, or completion of an arbitrary sparse target measure.

## 1. Literal chart and allowed source

Fix one actual source \(E=(x,y;u,v)\), with \(f(z)=z^3+\kappa z\) and
\[
 J=x-y,\quad K=u-v,\quad G=f(x)-f(y),\quad
 t=G-(f(u)-f(v)).
\]
The variable actual target \(F=(X,Y;U,V)\) lies on the true equation \(f(X)-f(Y)-f(U)+f(V)=t\). Put
\[
 r=X-Y,\quad s=U-V,\quad G'=f(X)-f(Y),\quad M_1=(X+Y)/2,\quad M_2=(U+V)/2.
\]
In the ordinary live chart \(J,K,r,s,\Delta r=r-J,\Delta s=s-K\) are nonzero, and the recovered original horizontal mark and a second literal slope are
\[
 H=\frac{(G'-G)(rs-JK)}{(r-J)(s-K)},\qquad
 \Lambda=\frac{r-J}{s-K},\qquad C_0=\frac{G'-G}{r-J}.
\]
Every formula below is on the actual source and true same-\(t\) target equation, not a different re-pairing. All functions are used where their denominators are units; any parameters leading outside this chart must be excluded or treated elsewhere.

Absorb the quartet signs in the signed raw source and target lists \(a=(x,-y,-u,v)\), \(b=(X,-Y,-U,V)\). Use distinct physical abs-roots, and require the eight oriented source scores \(f(\pm a_i)\) nonzero and distinct. For each \(a_i\) also require \(f'(a_i)=3a_i^2+\kappa\ne0\) and \(-3a_i^2-4\kappa\ne0\). These exclude actual critical, repeated-score and a finite number of signed source-root slices, not a condition on the variable target count. The finite-field versions impose the same predicates at the named prime and take characteristic \(>3\). Over the integers and any fixed polynomial-height source there are \(O(1)\) exceptional primes at a given polynomial prime scale coming from these nonzero predicates.

The 64 literal crossing functions are \(a_i\pm b_j\) and \(f(a_i)\pm f(b_j)\). Equivalently for squareclass independence use the 32 linear and 32 curvature functions in the ratios
\[
                    f(z)-f(w)=(z-w)Q(z,w),\qquad
                    Q(z,w)=z^2+zw+w^2+\kappa ,
\]
with real signs assigned consistently (constant factors \(-1\) are harmless here). For exact character estimates any product of literal functions rewrites into this triangular basis, adjusting exponents: a nontrivial tuple in the original basis stays nontrivial in the linear/curvature basis.

## 2. All 64 classes remain independent over either pair of actual recovered labels

Over an algebraic closure let \(D\) fix one signed target coordinate \(b_j\) to one of the values below. For its linear divisor use the appropriate literal source \(\pm a_i\). For its curvature divisor use either nonliteral root of \(Q(\pm a_i,w)=0\). The source conditions ensure the latter roots are distinct, different from the literal source, and map to the same cubic score as that source. Distinct signed source scores ensure that different such sources cannot have a common root in these divisors. For a chosen slot, let the corresponding **unsigned chart-coordinate** \(X,Y,U\) or \(V\) equal the resulting signed constant with the appropriate fixed sign. Denote it by \(w\).

Each \(D\) is an absolute irreducible surface. For example with \(X=w\), use \(r=w-Y\) and \(s\) as two free coordinates. The lower midpoint satisfies
\[
 M_2^2=\frac{(f(w)-f(w-r)-t)/s-\kappa-s^2/4}{3}.
\]
Over the field in \(r,s\) the right side has a simple pole at \(s=0\), since \(f(w)-f(w-r)-t\) is a nonconstant cubic; hence this is a genuine quadratic extension. The other upper fixation is identical, and fixing a lower slot transposes the roles. The same quadratic presentation before the fixation gives an irreducible true target threefold. At the generic point of each fixation \(D\), \(b_j-w_{\rm signed}\) is a local parameter: on the open nonzero-gap chart the other midpoint has nonzero derivative in the defining equation. The linear factor is therefore simple, and so is the curvature factor at its chosen nonliteral root. The other 63 functions in the **linear/curvature basis** are units there. In particular the raw/current-score factors need not separately have private divisors at a literal crossing; one uses the displayed triangular basis.

On \(D\) for an upper fixation, \(G'\) is a cubic in \(r\) with leading coefficient 1, and \(r,s\) are algebraically independent. In the simplest case \(X=x\),
\[
              C_0=Q(y,x-r),\qquad H=C_0\bigl(r+K\Lambda\bigr).
\]
For any other fixed \(w\) the same latter formula holds with \(C_0=(G'(r)-G)/(r-J)\), of leading behavior \(r^2\). At fixed \(\Lambda\) the \(H\)-function of \(r\) is nonconstant with pole of order three at infinity. Thus \(D\) dominates the two-coordinate base \((H,\Lambda)\), separably in characteristic \(>3\). It also dominates \((H,C_0)\), since \(C_0\) varies rationally with \(r\) and \(H\) then varies with \(s\) at fixed \(r\). For a lower fixation \(G'\) is a cubic in \(s\) (the exact lower score plus \(t\)), and the useful rearrangements are
\[
 H=\frac{G'-G}{s-K}(s+J/\Lambda)
   =J C_0+\frac{(G'-G)s}{s-K}.
\]
At fixed \(\Lambda\) the first expression is genuinely cubic in \(s\); at fixed \(C_0\) use the second and let \(s\) vary, with \(r=J+(G'-G)/C_0\). This proves the same dominance for all lower slots. Signs in the crossing functions only change the chosen fixed \(w\), never these leading powers.

Consequently the valuation along \(D\) vanishes on every nonzero rational function of \((H,\Lambda)\) (or of \((H,C_0)\)): it restricts to a function on a dominant two-dimensional image. On an arbitrary nontrivial product, with exponents taken modulo two, pick such a private divisor of an odd linear or curvature exponent. Its valuation is odd. Thus the 64 classes are independent modulo squares **even allowing multiplication by any nonzero rational function of the two displayed known labels**. This is a function-field statement on the real algebraic receiver with its actual slots. It rules out a universal rational squareclass formula from \(H\) and either second mark, including a fixed finite menu of such rational formulas as identities. It does not by itself bound the possible squareclasses on a sparse true integer roster, or rule out an arithmetically small menu unrelated to rational functions of the labels.

## 3. The exact double-label fibre and a complete O(sqrt(q)) bound

Take \(H=h,\ \Lambda=\lambda\), with all chart denominators nonzero. In the native equations these labels give
\[
 \begin{split}
 s&=K+(r-J)/\lambda,\quad G'=G+\frac{h(r-J)}{r+K\lambda},\\
 M_1^2&=\frac{G'/r-\kappa-r^2/4}{3},\qquad
 M_2^2=\frac{(G'-t)/s-\kappa-s^2/4}{3}. 
 \end{split}                                                       \tag{1}
\]
Outside an explicit bounded-degree exceptional locus in \((h,\lambda)\) (include \(\lambda=-J/K\), \(\lambda h=0\), and the zero/pole values in the next two tests), the two rational radicands are independently nonsquares over the algebraic closure of the base. At \(r=0\) only \(M_1^2\) has a simple pole (\(G'(0)\ne0\)); \(M_2^2\) is a finite unit there. At \(s=0\), i.e. \(r=J-K\lambda\), only \(M_2^2\) has a simple pole (\(G'-t\ne0\)); \(M_1^2\) is a finite unit there. These unit requirements are not identities in \(h,\lambda\), since \(G'\) at the respective point varies linearly in the independent \(h\). Thus (1) gives a geometrically integral degree-four function-field cover of the \(r\)-line, of bounded geometric genus. Its points are the true signed raw slots on the complete native fibre (apart from the bounded number of removed points on the chart). It is not the score plane in place of the original raw equation.

The separated private divisors persist in this **same** receiver. Each \(D\to(H,\Lambda)\) is dominant and generically finite separable by §2 (on \(\overline{k}(r,\lambda)\) it is \(H=C_0(r)(r+K\lambda)\); extension to the other midpoint is quadratic). Thus on a base open it has a nonempty reduced transverse fibre. Any two different crossing divisors intersect in dimension at most one, so their intersections do not dominate the two-label base. Removing the finitely many image closures, ramified loci and chart boundaries gives, for every retained \((h,\lambda)\), a simple isolated geometric place of each chosen linear/curvature factor on (1). These exclusions have bounded degree, uniformly in the characteristic-good source: one may explicitly eliminate the other midpoint and solve the resulting degree-at-most-four equation \(H=C_0(r)(r+K\lambda)\) (with the lower-slot variant and all known denominator factors removed). Nonzero leading coefficients/discriminants in the separable maps and the fixed-degree pairwise intersection eliminations give the stated bounded complexity. This does not require those individual places to be rational over the measuring field. The earlier \(\pm\)-source-privacy and characteristic predicates ensure the same reasoning over the algebraic closure of each such prime field.

Take any nonprincipal joint multiplicative character on the **actual crossing functions** at the named prime. Express its powers with a primitive character of \(\mathbb F_q^\times\), rewrite in the linear/curvature basis, and pick a factor whose exponent is nonzero mod \(q-1\). At its private simple place the product exponent is exactly that nonzero exponent. Thus there is no geometric cancellation to a principal Kummer trace on (1). The ordinary [Weil rank-one curve estimate](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) gives \(O(\sqrt q)\) for the entire complete fibre sum of that native mode, uniformly away from the bounded-degree parameter exception. The genus and number of singular places are bounded by the fixed rational degrees in (1) and the finite number of original crossing factors; character orders do not increase the number of tame singular places.

For a single fixed \(h\), outside a bounded exception of \(h\)'s the removed polynomial in \(h,\lambda\) vanishes at only \(O(1)\) choices of \(\lambda\). Summing the completed curve estimates gives an \(O(q^{3/2})\) complete native signed bound on \(H=h\), even with any fixed multiplier of size at most one depending only on \(\Lambda\bmod q\). The bad \(\lambda\) fibres have at most \(O(q)\) points each on the actual unit chart by (1), even if their geometries degenerate. This consequence legitimately uses a single horizontal label, but still a complete target surface. The two physical target weights per source and an old pair-dependent fold cannot be inserted as arbitrary pointwise multipliers in either complete sum. Also the two *tested* values modulo \(q\) do not become equal exact rational values in the integer count.

The [actual integer and field regression](../experiments/support_exact_horizontal_relative_squareclass_curve.js) uses \(E=(2,1;5,3)\), \(F=(10,4;19,18)\), pure cubic \(t=-91\), and the literal pair labels \(H=-3716/5\) and \(\Lambda=-5\) on a distinct-eight-root equality. At \(q=2203\) all source cubic inverse roots are available, the true complete fibre has 2052 actual residue quadruples, and its rational branches exhibit 18 isolated simple raw flags and 16 isolated simple curvature flags (other private places can be nonrational). Sample native full-fibre sums are compared on the literal unit mask. The general separable dominant-divisor proof, not this finite inventory, covers all geometrically private places. **Main proof OPEN.**
