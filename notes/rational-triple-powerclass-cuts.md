# Rational power-class selectors for the true signed triple

This extends the [affine corrected-product cut](depressed-triple-affine-cube-class-comparisons.md). The bounds are at the target scale on a new type of **marked** collision. There is no claim that the unrestricted off-diagonal satisfies these markings. We keep the actual five anchor roots throughout.

## 1. An affine factor of a rational selector

Use the integer depressed cubic \(f(X)=X^3+kX\) and for a true signed triple put
\[
 S=X+Y+Z,\quad D=(X+Y)(Y+Z)(Z+X)\ne0,\quad
 t=f(X)+f(Y)+f(Z),\qquad E=3D-kS=S^3-t .
\]
Heights are \(M^{O(1)}\) for a fixed original polynomial. For a generic signed eight-root collision, expose five anchors which fix \(t\) for the three remaining signed slots, as in the affine note. All talk of recovering \(X,Y,Z\) from \(S,t\) uses the *nonzero* \(D\); there are only divisor-many ordered signed factorizations.

Let \(\mathcal R(U)\in\mathbb Q(U)^\times\) be a selected function of bounded degree and polynomial coefficient height. Factor it over \(\mathbb Q\), combining repeated factors in numerator and denominator, so
\[
 \mathcal R(U)=c(aU-b)^m\prod_i F_i(U)^{m_i}
\]
with \(c\ne0\) rational, \(a\ne0\), \(3\nmid m\), and primitive coprime \(F_i\) also coprime to \(aU-b\). The integers \(m_i,m\) may be negative. Mark that the rational value \(\mathcal R(E)\) is nonzero finite and has cube class \(d\), represented by a positive cube-free integer. Any attained class has polynomial height, since actual \(E\) and all fixed-degree factors do.

For each prime
\[
 p\nmid d\,c_{\rm num}\,c_{\rm den}\prod_i\operatorname{Res}(aU-b,F_i)
\]
dividing \(aE-b\), none of the other factors vanishes modulo \(p\), by the integral resultant identity. Thus \(m\,v_p(aE-b)\equiv0\bmod3\), and \(3\nmid m\) forces \(v_p(aE-b)\equiv0\bmod3\). The positive cube-free part of \(aE-b\) consequently has only \(M^{o(1)}\) possibilities, because the indicated product of bad primes has bounded polynomial height. Its sign is part of the cube parameter. Once \(aE-b=eV^3\) is fixed to one such class, we use the exact pure-cubic norm
\[
 (aS)^3-a^2 eV^3=a^2(at+b).
\]
If \(at+b\ne0\), this gives \(M^\eta\) lifts for every \(\eta>0\), including the factorizable coefficient case. Thus the contribution of such marked tuples is \(O_{P,\eta}(M^\eta J n^5)\) for \(J\) classes chosen after the five anchors, as long as this specific nonresonance is obeyed. With \(a,b\) chosen from only the first four anchors, the fifth anchor is forced to a single cubic value at resonance. More generally \(a,b\) may be bounded-degree integer polynomials of that fifth root; if \(a(X)t(X)+b(X)\) is not the zero polynomial, it still forces only boundedly many fifth roots. At those choices, the fixed signed score triple has \(M^\eta n\) lifts, by fixing the root whose deletion leaves two of the same sign and using the pair-sum factor. The same \(n^5\) bound allows finitely many zeros/poles of \(\mathcal R\) as a separate stratum: each supplied zero/pole determines \(E\), hence at most one \(S\). A function may be chosen fully adaptively per five anchors when no resonance exclusion has to be proved.

For instance, the class of the ratio \((E-b_1)/(E-b_2)\) is enough when \(b_1\ne b_2\). Here the only added primes are those in the difference \(b_1-b_2\), plus the supplied class. Either affine point can be used, so at least one norm is automatically nonresonant even if both \(b_1,b_2\) are chosen after seeing all five roots.

## 2. Two algebraic branch points, no norm resonance

There is a uniform alternative even when there is **no rational root or pole** of the selector. Let \(\alpha\ne\beta\) be two distinct finite zeros or poles of \(\mathcal R\), with both orders nonzero modulo three. Let \(K=\mathbb Q(\alpha,\beta)\), of bounded degree. With a fixed \(\mathcal R\) and one supplied class \(d\), the number of integer \(u\) in the actual polynomial-height range with \(\mathcal R(u)\) in that class, away from zero/pole values, is
\[
 \ll_\eta M^\eta\,|\operatorname{Cl}(K)[3]|.
 \tag{1}
\]
This bound counts the possible \(u\) **without** using \(u=S^3-t\). Constants are uniform in the coefficients subject to the fixed degree and polynomial height bounds. In particular it is a true divisor-scale bound when the two points lie in one fixed number field, or more generally when the displayed class-group factor is subpower. The result includes a quadratic numerator factor with nonzero fixed square class of its discriminant, of order not divisible by 3, even if the remaining factors have unrelated splitting fields.

Here is the exact reduction to [Evertse–Silverman, Proposition 1 and its proof of Theorem 1(a)](https://ir.cwi.nl/pub/1788/1788D.pdf). Take the archimedean places and the finite places over the rational primes dividing \(d\), the numerator/denominator coefficient content of \(\mathcal R\), and the leading coefficient and nonzero discriminant of the squarefree part of the reduced numerator times denominator. All these integers have polynomial height because degrees are bounded; signs are irrelevant. Write \(T\) for this finite set of places (with all archimedean places still included, as required in the proposition). Thus \(|T|=o(\log M)\) uniformly, by the divisor bound for integers of polynomial height. At each finite place of \(K\) outside \(T\), both branch points are integral, their difference is a unit, and the remaining distinct factors do not vanish at their reductions. This follows from the discriminant unit: the quotient after dividing off \(U-\alpha\) is integral locally by monic division, with unit value at \(\alpha\), and similarly for \(\beta\). The same statement holds for a root in the denominator. In particular, if \(u-\alpha\) has positive valuation, the valuation of \(\mathcal R(u)\) in **\(K\)** is its order at \(\alpha\) times \(v(u-\alpha)\). Because the prescribed rational class is a unit outside \(T\) and the order is coprime to three, \(v(u-\alpha)\) is divisible by three; the same is true for \(\beta\). This works directly in \(K\); divisibility proved only in a larger splitting field could introduce a ramification factor and would not by itself suffice.

Put \(z=(u-\alpha)/(u-\beta)\). Outside \(T\), the valuations of numerator and denominator are nonnegative with minimum zero. Hence \(v(z)\in3\mathbb Z\) and
\[
 v(1-z)=-v(u-\beta)=\min(0,v(z)).
\]
Thus the ideal of \(z\) is a cube away from \(T\), and \((1-z)=(1,z)\) away from \(T\), in the notation of Proposition 1. Its proof (Lemma 1 for the \(T\)-supported cube classes, then the uniform two-term bound per class) gives
\(17^{6[K:\mathbb Q]+|T|}3^{2|T|}|\operatorname{Cl}(K)[3]|\).
The cross-ratio is injective in \(u\), proving (1). These hypotheses do not require global principality, unramifiedness, or any uniform class-number assertion. For \(\mathcal R(E)\) on actual triples set \(u=E\), then solve \(S^3=t+E\) and factor \(D\), giving \(O_\eta(M^\eta J n^5)\) whenever the two branch points lie in a fixed field uniformly over the allowed selectors. In this argument there is no affine norm resonance to handle.

For the **original** unadjusted product class one can instead choose \(u=S\), \(\mathcal R(U)=U^3+kU-t=3D\); this recovers the class-group multiplier for a general fixed cubic. It is unconditional at the target scale on levels whose two-root field has subpower 3-torsion, but that does not assert subpower torsion for all of the varying fields, or an appropriate *actual weighted* average over the levels. Generic unweighted class group averages over discriminants do not replace that missing weighted assertion.

## 3. Why the score identities alone do not furnish the marked selectors

Over an anchor field \(F\) of characteristic zero, the cubic cover \(S\mapsto E=S^3-t\) is unramified above all finite \(E\ne-t\), and has ramification index three above \(-t\) and infinity. Thus if \(\mathcal R(S^3-t)\) equals an anchor constant times a cube **as a rational function**, its only possible nonzero orders modulo three are at \(-t\) and infinity. Over an algebraic closure this follows directly by pullback of valuations; descending the rational factors to \(F\), it says
\[
 \mathcal R(E)=c(E+t)^j T(E)^3,\qquad c\in F^\times,\quad T(E)\in F(E)^\times.
\]
The \((E+t)^j\) term is exactly the tautological cube class, not an admissible nonresonant affine selector. A pair of distinct values of \(t\) with the same automatically cubical function would even force \(j=0\bmod3\) on both.

The obstruction survives including all three unknown roots of the actual algebraic level, not only the abstract identity. Over \(F(S)\), put \(U=S-X,V=S-Y,W=S-Z\). The plane fibre is
\[
 UV(2S-U-V)=(S^3+kS-t)/3.
\]
Over the algebraic closure of \(F(S)\) it is a smooth plane cubic. At infinity the three directions \(U=0,V=0,U+V=0\) are distinct smooth points. In the affine chart the nonzero right side forces \(U,V,W\ne0\), so singularity requires \(U=V=W=2S/3\), and then the incompatible identity \((S^3+kS-t)/3=8S^3/27\). Smoothness of a plane projective cubic implies geometric integrality (geometric components of a reducible plane curve meet). Consequently \(F(S)\) is relatively algebraically closed in the function field of the actual triple fibre. A constant-times-cube certificate using **any rational function of all three unknown roots** would give a cube root algebraic over \(F(S)\), so it already lies in \(F(S)\) and is subject to the same branch obstruction. The analogous claim for an auxiliary triple sharing one anchored actual root follows because its two free roots lie in an extension of degree at most two of the field of their sum, and a noncube cannot become a cube in a quadratic extension. These are obstructions to automatic rational identities using isolated score constraints, not to an arithmetic inverse or genuinely coupled overlaps between varied triples.
