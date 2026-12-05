# A true old square in all four native recuts need not give an early rational squareclass menu

There exist arbitrarily large genuine **selected old** primes \(p\mid t\), polynomial-height positive integer inputs, and one fixed physical five-root prefix \((E,x_F)\) at the true exact \(t\), with polynomially many literal live completions \(F\). The unchanged four-native compound has quadratic value \(+1\) at that old prime on **every** completion. Yet every prescribed rational squareclass of the very **same complete word** accounts for only \(M^{o(1)}\) completions. This separates the actual field square from a predicted short rational squareclass menu; it does not refute extraction using genuine scalar fixed-power excess (these examples do not supply such excess).

The identities and live native word are those of [the four divisor-compatible recuts](original-four-native-recuts-and-denominator.md), not an auxiliary polynomial chosen after seeing an edge. For the underlying nonpure five-prefix parametrization see [the earlier ternary example](https://github.com/Su-long-ai/math/blob/3a8fc49ac4122af2b8f3c58343c3e243edc4db11/notes/support-root-score-three-shift-prime.md#4-the-exact-cubic-level-alone-can-have-large-private-five-prefix-fibres). **Choosing which of the five roots to put in the target matters:** choosing its quadratic root as the fixed head in the construction below makes the two source chord gaps opposite, and then a native vertical gate fails at every \(p\mid t\).

## 1. Actual rows and an unbounded old prime

Use \(f(X)=X^3-3X\),
\[
 c(z)=60z^2-2,\qquad B(z)=3z(20z^2-1),\qquad W=B(v),\qquad
 a=(W-60)/5
\]
with \(v\) a large positive multiple of 5. Take the literal old orientation
\[
 E=\bigl((W-10)/5,\ (7W-20)/5,\ c(v),\ (7W+30)/5\bigr),\qquad
 F=\bigl(a,\ B(u)-10,\ c(u),\ B(u)+10\bigr).
\]
All eight raw roots are positive for \(u,v\) large; their distinctness and live residue conditions are verified below. Put \(t=f(a)+1942\). For \(F\) the identity is
\[
 f(B(u)+10)-f(B(u)-10)=60B(u)^2+1940,\qquad
 f(c(u))+2=60B(u)^2.
\]
For \(E\), directly,
\[
 f((W-10)/5)-f((W-60)/5)+f((7W+30)/5)-f((7W-20)/5)
 =60W^2+1940
\]
(as a polynomial identity in \(W\)). Subtract \(f(c(v))\) to get the same \(t\). These are actual four-minus-four integer collisions, with \(E\) and \(F_0=a\) fixed before the target parameter.

The polynomial \(T(v)=125t\) has degree nine:
\[
216000v^9-32400v^7-648000v^6+1620v^5+64800v^4+643473v^3
 -1620v^2-32175v+31250 .
\]
Schur's elementary prime-divisor argument for the nonconstant integer polynomial \(T(5w)\) gives arbitrarily large primes with a root \(w\bmod p\). Indeed otherwise take \(w_0\) where \(P(w_0)\ne0\), substitute \(w=w_0+P(w_0)z\), divide by \(P(w_0)\), and restrict \(z\) to multiples of the finite set of candidate primes; the resulting integer polynomial is \(1\) modulo every candidate, contradicting unbounded absolute value. Take \(w\in[p,2p)\) in its selected residue, so \(v=5w\asymp p\), and discard the finitely many bad primes in §2. Then \(p\mid t\ne0\) genuinely. Transposing the two negative slots leaves the literal exact level \(t\), and the two full chord reversals have exact level \(-t\); the **same** \(p\) divides every one of these levels.

## 2. Genuine residue isolation and four literal orientations

Take \(u\in[p,2p)\), one parameter per residue. The [finite coefficient certificate](../experiments/check_support_native_early_squareclass_obstruction.py) checks 256 gates: nonzero raw roots and scores, every raw/score pair sum and difference, and the true gap/upper score/head score/numerator/denominator gates on all four native faces in all four orientations. Explicitly the two chord factors used are
\[
 N=(x-y)Q(X,Y)-(X-Y)Q(x,y),\quad
 D=(X-x)Q(Y,y)-(Y-y)Q(X,x),\qquad Q(s,z)=s^2+sz+z^2-3.
\]
The test treats each gate as a polynomial in \(u\); the gcd of \(T(v)\) and all its coefficient polynomials in \(v\) is \(1\). This certificate uses reduction at the single prime 11, **not** numerical testing at the eventual \(p\)'s: \(T\) retains degree nine and is irreducible modulo 11, and every gate has a coefficient with nonzero remainder. This proves the gcd claims in characteristic zero. Clearing denominators in each one-variable Bézout identity gives nonzero integer constants depending only on the displayed fixed family. At any of our \(p\)'s outside their finitely many divisors the corresponding gate is a genuinely nonzero polynomial in \(u\) after \(v\) is selected. The total number of roots to delete is bounded independently of \(p\). All complete checkerboards \(V_h,V_v,V_h^-,V_v^-\) are consequently units on the surviving literal source-target pairs. No surrogate \(N\) or \(D\), orientation independent prime, or changed exact level is used.

To realize native isolation against **one common ambient** \(A\), further select \(\gg p\) parameters with no overlaps of any of their three moving signed raw or score residues. The conflict graph on the surviving parameters has bounded degree: each possible signed raw/score target value has only \(O(1)\) roots of any of the finitely many nonconstant moving polynomials, of degrees at most nine, at every sufficiently large \(p\). The fixed five raw/score slots have already been protected by the gates. A greedy independent set suffices; take a sufficiently small fixed fraction so the double-sign raw and score constraints forbid fewer than \(p/2\) raw residue classes (each score has at most three raw preimages). Choose the input \(A\) to contain all these actual roots, and pad in the remaining raw residue classes. This does not create new native aliases for any used endpoint. Since actual raw roots are \(O(p^3)\), one can take \(n\asymp p^2,M\asymp n^2\) at critical height, with \(\gg n^{1/2}\) parameter completions and \(p\asymp n^{1/2}\). Alternatively at polynomial height \(M=O(p^3)\) use \(n\asymp p^{1/(1+\mu)}\) and retain \(\gg n\) live parameters, to put the actual old \(p\) on the superlinear \(n^{1+\mu}\) scale for any fixed \(\mu>0\). Both versions are polynomial-height inputs. These padded points are not new claim witnesses on the same level.

## 3. A private quadratic factor in the *exact* compound word

Let \(V_s\) be the original complete checkerboard in orientation \(s\) and \(W_s=V_s/V_s^-\). Write \(w(E,F)=W_hW_v\); the four-view identity over \(\mathbb Q\) is
\[
 w(E,F)=U(E)U(F)
 \left(\frac{f(F_0)-f(E_0)}{f(F_3)-f(E_3)}\right)^2,\qquad
 U(F)=\frac{(C_1-t)(C_2-t)}{C_1C_2},
\]
where \(C_1=f(a)-f(c(u))\), \(C_2=f(a)-f(B(u)-10)\). In particular \(U(E),U(F)\equiv1\bmod p\) and the actual native compound is a square. Over \(\mathbb Q\) its squareclass is exactly that of \(U(E)U(F)\), **not** that of the displayed squared ratio.

For fixed \(E,a\) the quadratic
\[
                  G(u)=60u^2-a-2
\]
divides \(C_1\) just once and is coprime to the remaining factors \(C_1/G\), \(C_2\), \(C_1-t\), \(C_2-t\) over \(\mathbb Q[u]\). At the two real roots of \(G\), \(c(u)=a\), the derivative \(f'(a)\ne0\), and \(|B(u)|^2=(f(a)+2)/60\) gives \(|B(u)\pm10|\gg a\) for large \(a\). Thus \(C_2\ne0\), \(C_2-t=f(c(u))-f(B(u)+10)\ne0\), and \(C_1-t=-t\ne0\). This works whether \(G\) is irreducible or split. The product of the nonzero resultants with \(G\) is a fixed integer of polynomial height, determined by the actual prefix. Outside its prime divisors, every odd valuation of \(G(u)\) is exactly the odd valuation in the squareclass of \(U(F)\).

Now hold any predicted signed rational squareclass of the literal \(w\) fixed before \(F\). If there is a witness, the predicted class has polynomial-height squarefree representative. Since \(U(E)\) is known, the preceding gcd isolates the signed squareclass of \(G(u)\) up to \(M^{o(1)}\) possibilities (an arbitrary subset of the primes of one polynomial-height nonzero resultant, and a sign). For any such actually occurring signed squarefree integer \(d\), \(G(u)=d z^2\) implies the bona fide nonzero binary norm
\[
           (60u)^2-60d\,z^2=60(a+2)\ne0 .
\]
The usual polynomial-height degree-two norm/divisor bound gives \(M^{o(1)}\) solutions, uniformly in the actual variable \(d\): for a square discriminant factor the two linear factors, and otherwise combine ideal divisor count with the bounded-height unit packing in the quadratic field. See also the coefficient-uniform norm use in [the crossed-norm proof](original-one-key-opposite-affine-and-rectangle-anticoncentration.md). Zero norms and factors do not occur. Thus a menu of \(J\) rational classes captures only \(JM^{o(1)}\) real completions, even though their old native quadratic phase is identically \(+1\). This is a scale-growing obstruction to inferring an early rational class menu or a too-small valuation norm from the one native square identity. It does not eliminate the possibility that an *additional*, genuinely positive global excess implication might force a suitable short menu.

The runnable regression uses \(v=15,p=27941\) and the real exact level \(t=66326842702744\): it builds 64 actual literal full words, all live at the same old prime, all native squares, and no two in the same rational squareclass. The characteristic-zero gcd certificate and the finite numerical witness are separate checks.
