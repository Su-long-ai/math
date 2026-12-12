# True cross-row short-fibre charges

**Proved receivers, not supplies and not the general scalar moment bound.**
Let \(f(X)=AX^3+BX^2+CX+E\), \(A\ne0\), and \(S=f(X)\), where
\(X\subset[1,M]\cap\mathbb Z\) and \(|X|=n\). Discard a bounded \(f\)-dependent set of smallest roots whenever needed to make \(3Ax+B\) have the same nonzero sign. Write \(L\) for factors \(O_{f,\epsilon}(M^\epsilon)\), with a sufficiently small exponent used at every divisor step. In the low-fold model of [the shared true lift](original-rigid-second-digit-lifts-and-cube-exclusion.md), at one typical prime \(p\)
\[
  K_2=\{D/p^2:D\in 2S-2S,\ p^2\mid D\},\qquad |K_2|\le (n/p)^2 n^{o(1)} .
\]
The same small color prime \(s\ne p\) may be chosen to divide no nonzero member of any required fixed fold \(Z\cap p^3\mathbb Z\). This is a constraint on actual integers, not just residues. The arguments below state which hypotheses they need.

## 1. A true equal-sum return costs only the shared kernel

The standard true equal-raw-sum identity, also in [the public peer note, §3 (2)](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/01_D8_Equivalence_and_Integer_Branches.md), is
\[
 x_1+x_2=y_1+y_2=w
 \ \Longrightarrow\
 f(x_1)+f(x_2)-f(y_1)-f(y_2)
      =(3Aw+2B)(x_1-y_1)(x_1-y_2).
\]
If the difference \(D\) is nonzero and fixed, signed divisors determine all three factors and then all four roots, up to \(L\) ways. Consequently the total number of **original**, nonzero-score, equal-raw-sum returns over all possible rows and row pairs having \(p^2\mid D\) is at most \(L|K_2|\). In particular, for both pairs entirely within any one fixed raw row \(r\bmod p\) their true sum equality already gives \(p^2\mid D\), so the bound holds after summing over **every** raw \(r\). No color or conjectural menu of \(r\)'s is used for this case. Diagonal true pair permutations give \(D=0\) and have no such bound; the \(D=0\) non-permutations on a fixed true raw sum need \(3Aw+2B=0\), a bounded \(f\)-dependent case for positive roots.

## 2. Two raw-matched rows and a supplied real ratio

Use two genuine raw residue rows \(r_1,r_2\bmod p\), possibly equal, on which \(x\bmod p^2\) is injective. Match \(x_i\equiv y_i\equiv r_i\bmod p\) and \(x_i\equiv y_i\bmod s\), \(i=1,2\); the two pairs need not use the same color. Suppose their **integer** crossed differences are
\[
                   x_1-y_1=a h,\qquad x_2-y_2=b h
\]
for a supplied coprime ordered signed pair \(a,b\ne0\), \(h\ne0\).
Assume \(p>\max(|a|,|b|,|a+b|)\), and \(p\) avoids the fixed nonzero coefficients and, if nonzero, \(3AC-B^2\). Over all rows and colors there are at most \(L\) such quadruples for each nonzero score difference \(D\in p^2K_2\). A bank of \(J\) supplied primitive ratios therefore costs \(LJ|K_2|\).

Indeed \(h\mid D\), by taking the difference of the integer cubic at each pair. Also \(v_p(h)=1\), by the raw matching and genuine second-digit injectivity in each pair. On setting \(V_1=6Ay_1+3Aa h+2B\), \(V_2=6Ay_2+3Ab h+2B\), completion of squares gives
\[
 aV_1^2+bV_2^2
  =N:=12A D/h-3A^2(a^3+b^3)h^2-(a+b)(12AC-4B^2).                    \tag{1}
\]
There are \(L\) choices of \(h\). The right side cannot vanish:

* If \(a+b=0\), both subtracted terms vanish and \(D\ne0\).
* If \(a+b\ne0\) and \(3AC-B^2\ne0\), the right side is a unit modulo \(p\), using \(p\mid D/h\).
* In the remaining case a zero right side forces \(4D=A(a^3+b^3)h^3\), so \(p^3\mid D\). The pairwise same colors give \(s\mid D\), contrary to the choice of \(s\) on the true cubic fold.

For \(N\ne0\), multiply (1) by \(a\) and count elements \(aV_1+V_2\sqrt{-ab}\) of norm \(aN\). A square \(-ab\) gives direct signed divisor factorization. Otherwise these elements are algebraic integers in a quadratic field. The number of integral ideals of norm \(|aN|\) is at most the divisor function: over each rational prime there are at most two primes of residue degree one, and over an inert or ramified prime at most one local exponent assignment. For real fields, solutions factoring the same ideal differ by a unit; both embeddings have polynomially bounded size, and nontrivial quadratic unit size is uniformly bounded below by the golden ratio. Thus each ideal contributes \(O(\log M)\) elements in range, up to the bounded sign units. In imaginary fields there are at most six units. This proves the stated \(L\) bound uniformly even for allowed varying \(a,b\), since \(|a|,|b|\le2M\) whenever the true integer differences exist. Both true endpoints are recovered from \(V_i,h\).

This proof uses the common **actual** deep score kernel to remove a real norm-zero branch; a bound on its residue projection, or an assumed estimate for a nonzero norm used at zero, does not suffice.

## 3. One raw match and one square-score match already have fifth-scale price

There is a different bound requiring no ratio and only one raw match; it does not need low-fold structure. Let \(\mathcal B\) be a prime dyad and assume for the selected primes
\[
 \#\{x,y\in X:x\equiv y\bmod p\}\le L n^2/p,\qquad
 \max_{v\bmod p^2}|\{x\in X:x\equiv v\bmod p^2\}|\le L .
\]
Count original octets with equal four-score sums, such that for a prescribed balanced \(2+2\) recut and a prime in \(\mathcal B\) its roots satisfy
\[
          x_1\equiv y_1\bmod p,\qquad
          f(x_1)+f(x_2)-f(y_1)-f(y_2)\equiv0\bmod p^2,\qquad
          p\nmid f'(y_2).
\]
The total over primes is \(\ll L n^5\). For each \(p\), choose the true matched roots in \(Ln^2/p\) ways and \(x_2\) in \(n\) ways. The score congruence specifies \(f(y_2)\bmod p^2\); at most three nonsingular residue roots modulo \(p\) lift to corresponding roots modulo \(p^2\). Thus there are at most \(3L\) choices of \(y_2\). Their true score difference \(D\) is now fixed. The complementary balanced block has at most \(T_4(X)\ll Ln^2\) choices at that *exact integer* difference, by Cauchy–Schwarz on the binary score representation counts and the usual cubic divisor bound for a fixed binary sum. Hence the cost per prime is \(Ln^5/p\), and the dyadic reciprocal sum is bounded. All labels in this argument belong to the original octets. It does not say how to replace their native \(p\mid D\) by \(p^2\mid D\) or supply the one raw match.

## 4. A sharp modular parabola triple bound inside the rigid class

Let \(U\) be one good second-digit row and one color. By the exact lift in the linked checkpoint, any two triples giving the same \((\sum u_i,\sum u_i^2)\bmod p\) have the same actual \(\sum x_i\) and \(\sum f(x_i)\). Put \(z_i=3A x_i+B\); consequently both \(\sum z_i\) and \(\sum z_i^3\) are fixed. The elementary identity
\[
      (\textstyle\sum z_i)^3-\textstyle\sum z_i^3
          =3(z_1+z_2)(z_2+z_3)(z_3+z_1)
\]
has nonzero right side after the bounded initial root removal. Signed divisors and inversion of the three pair sums therefore bound each modular triple fibre by \(L\). The conditional result beats the general finite-field quadratic Vinogradov bound in this model, by using the *true* cubic lift. For arbitrary complex weights on \(U\) the normalized sixth moment of the modular parabola sum is bounded by \(L(\sum_{u\in U}|w_u|^2)^3\), by Cauchy per fibre and finite-field orthogonality. In particular \(3\{(u,u^2):u\in U\}\) has at least \(|U|^3/L\) elements. This does not supply a dense finite-field box, an arc, or a useful proportion of the original scalar eighth moment.
