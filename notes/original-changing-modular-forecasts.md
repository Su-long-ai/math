# Variable modular quadrics and shifted reciprocal bundles cannot forecast a hard real roster

Take an intact true fixed nonzero \(t\) roster of \(U\) directed four-root records from the cubic scalar energy. Write \(j,k\) for its two nonzero exact gaps, \(G=f(x)-f(y)\) for its true upper score, \(G-t\) for its true lower score, and \(L=M^{o(1)}\) for the fixed-degree and divisor/logarithmic costs. All retained integers have polynomial height, \(M\le n^{C}\). Fix any prime bank \(\mathcal Q\subset[Q,2Q]\), \(P=|\mathcal Q|\), \(Q=n^\sigma\) with \(\sigma>0\) fixed. The chosen formula, its coefficients, and which *actual rows* a formula is assigned to may depend arbitrarily on \(q\). This is an average in the auxiliary bank, **not** a free average over original \(p\mid t\).

## 1. A determinant prices deliberately chosen predictions at each prime

Let \(v(E)\in\mathbb Z^m\) have fixed \(m\) and height \(M^{O_m(1)}\). Suppose every nonzero integer linear combination with coefficient height \(M^{O_m(1)}\) vanishes on at most \(H\) true rows, with \(H=Ln\) in both applications. For each \(q\) choose at most \(J\) nonzero linear equations for \(v(E)\bmod q\). Assign any covered row to one of its satisfied equations, making the assigned cells disjoint; let \(b_{q,s}\) be the actual assigned row counts. Integer multiplicities from true tags can be carried as repeated rows if included already in \(H,U\). Then
\[
 \sum_{q,s}(b_{q,s}-H)_+^m \ \ll_m\ U^m{\log M\over\log Q}.                 \tag{1}
\]
Indeed after choosing fewer than \(m\) independent row vectors over \(\mathbb Q\), their rational span is contained in an exact hyperplane given by a nonzero integral normal of polynomial height (take a nonsingular coordinate minor and solve by Cramer; the zero span is harmless). At most \(H\) possible next real records lie in it. Thus each cell contributes at least \((b-H)_+^m\) ordered full-rank \(m\)-tuples. Each such tuple has a nonzero integer determinant of polynomial height. If counted at \(q\), that determinant is divisible by \(q\). At one \(q\) a tuple can be counted for at most one assigned cell. This proves (1) with **no prime independence**. In particular the total incidences \(B=\sum_{q,s}b_{q,s}\) satisfy
\[
 {B\over PU}\ \ll_m\ {JH\over U}
  +\left({J^{m-1}\log M\over P\log Q}\right)^{1/m}.                      \tag{2}
\]
For \(U\ge n^{1+\delta-o(1)}, P=Q^{1-o(1)}\), both terms save a fixed power if
\(J\le n^\gamma,\ 0\le\gamma<\min\{\delta,\sigma/(m-1)\}\). Equations chosen after examining the entire candidate roster are allowed; equations re-chosen separately for each tuple are not. When the even smaller subpopulation itself is a hard roster, the same argument applies directly there.

### Every affine quadric in \((j,k,G)\)

Use all ten affine monomials of degree at most 2. Every exact hyperplane section of this feature vector satisfies the [true arbitrary quadric level estimate](original-every-quadric-gap-gap-score-surface.md), so \(H=Ln,m=10\). Therefore even a differently chosen modular quadric at every auxiliary prime is power-thin in this precise bank-average sense, and a menu of \(J\) works as in (2). Nothing requires these quadrics to admit mutually consistent characteristic-zero coefficients.

## 2. A more targeted changing forecast, polynomial or rational in the actual bin key

Fix a nonzero integer shift \(a\) of bounded height independent of the auxiliary primes; use real rows with \(j\ne a\), \(K=G/(j-a)^2\). At each \(q\) discard nonunit denominators. A single reciprocal bundle of complexity \(d\) is any nonzero triple of field polynomials \(C,A,B\) of degree \(\le d\), assigned as
\[
                       kjC(K)-kA(K)-B(K)=0\pmod q.                       \tag{3}
\]
This includes \(j=a+c_q(K)+b_q(K)/k\) with both coefficients rational functions of bounded degree (clear their actual denominators and absorb the fixed \(a\)), arbitrary singular key-values at which the cleared triple vanishes, as well as vertical/horizontal degeneracies. These functions may change completely at the next prime. The relevant dimension is \(m=3(d+1)\).

To verify the exact input for the determinant, first consider any polynomial-height exact triple \((C,A,B)\) not identically zero. Clear a common \((J-a)^{2d}\) in the formal coordinates \((J,k,S)\). If \(B\ne0\), the restriction at \(k=0,S=t\) is a nonzero polynomial in \(J\), since \(t/(J-a)^2\) is a nonconstant rational function. Apply the [nonzero boundary theorem, §2](original-every-quadric-gap-gap-score-surface.md). If \(B=0\), cancel the true nonzero \(k\) first. The new boundary function is \(J C(t/(J-a)^2)-A(t/(J-a)^2)\). Were it identically zero, the involution \(J\mapsto 2a-J\) fixing the argument would force \(C=0\) and then \(A=0\). This is excluded. Thus \(H=Ln\) in all cases, with no assumption about a numerator/denominator gcd in the variable \(K\). Take the integer features \((j k K^i,\ k K^i,\ K^i)_{0\le i\le d}\) after common denominator clearing. Formula (2) applies verbatim.

**The correct original weight and co-bin normalization.** This has a direct use on the [actual one-key auxiliary supplier, §4](https://github.com/Su-long-ai/math/blob/193f2c75f7da110e2664322e20434b81aa0518a9/notes/support-one-tag-shifted-double-modes.md). Before choosing an opposing row, add the single-coordinate rival test for \(K\) itself: for fixed \(E\), every rival with *exact* \(K(F)\ne K(E)\) can collide at only \(L\) possible \(q\)'s, so all but an arbitrarily small prime fraction at \(E\) have at most \(LU/Q\) such neighbors. The exact-equal-\(K\) fibre has only \(L\) true records on this nonzero level (the numerator of reduced \(K\), times \(a^2\), is divisible by the true gap); keep its existing separate payment. This admissibility screen occurs **before** the same bank Cauchy, so still supplies \(\gg U^2/L\) marked pairs over the bank. On the weight dyad both original four-root weights are comparable to the same old dyadic weights, not uniformly replaced across unrelated rosters. Across all actual one-key bins, pairs with at least one endpoint predicted by at most \(J\) bundles per \(q\) now cost at most
\[
 O\big((LU/Q+L) B\big) \ \ll\ L U^2 \left[JLn/U+
 (J^{m-1}/P)^{1/m}\right].
\]
The same calculation with both dyadic weights restored gives a power saving against the original positive one-key supplier for the stated \(\gamma\). This is not merely an upper per unweighted ambient field.

**Boundary.** The result need not pay a fresh reciprocal line independently for each one of the \(\asymp Q\) possible keys at every prime. That would use \(J\asymp Q\) for unrestricted constant charts. It also does not compare the auxiliary lower with the original large-\(p\) signed upper. No main-proof closure is claimed.

## 3. Outside comparisons and exact check

The determinant in (1) is a fixed-dimensional local-to-global argument, rather than an application of [Walsh, *The algebraicity of ill-distributed sets*, v2](https://arxiv.org/pdf/1307.0259). Walsh's inverse-sieve theorem produces a polylogarithmic-complexity hypersurface under control of residue counts on a suitable full prime range; such an equation is neither a fixed quadric nor guaranteed to fall in the boundary class needed here. [Browning–Verzobio, Thm. 1.1](https://arxiv.org/html/2408.11453v2) instead fixes an absolutely irreducible affine surface and a congruence in two variables with a unit constant term, producing a curve cover plus exceptional points; it does not assert (1) for freely changing predictions. We use neither as a fixed-degree exact scalar theorem.

[Exact executable test](../experiments/original-changing-modular-forecasts.js) uses only true rows for \(f(x)=x^3,\ A=[1,27]\); 440 of 960 sampled ordered decuples have nonzero quadric determinant. One full-rank decuple at \(t=1449\) has determinant \(45656851035678519647600640\), divisible by 47. The same level has a six-row bundle (shift \(a=2\)) of exact determinant \(7331680267358819097600\) admitting the modular coefficient normal \((25,0,23,4,11,34)\bmod 41\) in the degree-one features, despite being full-rank in characteristic zero. This is why paying primes dividing a **nonzero** determinant, rather than excluding every small modular exceptional packet, is necessary.