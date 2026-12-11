# Nonpure common quadratic binary increments at the ramified infinity chart

This extends the [low-degree common increment obstruction](support-exact-common-binary-shift-degree-two-obstruction.md) to fixed **nonpure** \(f(z)=z^3+\kappa z\), \(\kappa\in\mathbb Z\setminus\{0\}\), for degree-two increments ramified over infinity. For a fixed polynomial-height rational quadratic map of this type, there are at most \(L(1+M^{1/2})\) distinct **actual original integer** binary levels \(|u|\ll M^3\) which can be transported by rational-function pairs through that one exact common increment, \(L=M^{o(1)}\). At \(M\asymp n^2\), this precludes an \(n^{1+\delta}/L\)-level nonpure star of this type. The assertion only needs existence of the finite function pair, not passage through its designated actual old pair. The nonpure quadratic case with both branch values finite is not claimed.

As in the pure note, use a rational change of parameter and complete the square to put the one shared shift into \(A t^2+B\) with \(A\ne0\). For an old label \(u\) put \(C=B+u\), and consider the generic level \(L_0=A t^2+C\). To avoid confusion with the subpower symbol \(L\), denote the free Weierstrass base coordinate by \(z\). Exclude the at most three \(C\)'s in \(\{0\}\cup\{27C^2+16\kappa^3=0\}\). Put \(\gamma=4A/3\).

## 1. An explicit geometric basis of the relevant twist

The base Weierstrass equation from the preceding note is
\[
 E_z: Y^2=X^3+aX+b(z),\quad a=-48\kappa^2,\quad b(z)=-128\kappa^3-432z^2 .
\]
Its \(\mathbb Q(z)\)-points are only the origin, as proved there. On the quadratic extension \(t^2=D=(z-C)/A\), a finite binary section gives a nonzero point. The sum of the point with its conjugate \(t\mapsto-t\) is a point over \(\mathbb Q(z)\), hence the origin. It thus descends to a nonzero rational point of the twist
\[
                    E_z^D: Y'^2=X'^3+aD^2 X'+b(z)D^3,
                  \quad (X',Y')=(DX,D^{3/2}Y).
\]
There is no nontrivial rational torsion to consider: on the *base-changed* curve over \(\mathbb Q(t)\), infinity has additive type \(IV\) (the coefficients in the minimal model at infinity have valuations 4 and 2, discriminant valuation 4), with component group of order three. Thus torsion has order dividing three by [Schütt–Shioda, Lemma 7.8](https://arxiv.org/pdf/0907.0298#page=35). A rational 3-division root \(X(t)\) would be a polynomial by the monic division equation. The term degrees in the polynomial \(3X^4+6aX^2+12b(A t^2+C)X-a^2\) have a unique largest value whenever \(m=\deg X>0\): for \(m=1\) it is \(m+4\), and for \(m\ge2\) it is \(4m\). For \(m=0\) the degree-four coefficient forces \(X=0\), impossible since \(a\ne0\).

The twist surface itself has finite fibres \(I_2\) at zero, two \(I_1\)'s at the other old finite singular points, and \(I_0^*\) at \(z=C\). Infinity has \(II\): the coefficients at infinity have valuations 2 and 1, discriminant valuation 2. These types are verified from the displayed minimal models and the characteristic-zero table in [Schütt–Shioda](https://arxiv.org/pdf/0907.0298#page=13). The Euler sum is 12; equivalently this globally minimal model over \(\mathbb P^1\) has \(n=1\) in their §§8.2–8.4 and is a rational elliptic surface. Its Picard number is ten, and Shioda–Tate gives geometric free rank \(10-2-1-4=3\).

Let \(s_1,s_2,s_3\) be the distinct nonzero roots of \(s^3+4\kappa s=4C\); choose signs of \(\ell_i^2=\gamma/s_i\). Holding the raw sum \(x+y=s_i\) and setting raw difference \(x-y=\ell_i t\) gives three honest binary sections over the algebraic closure, since \(4(A t^2+C)=s_i^3+4\kappa s_i+3s_i\ell_i^2 t^2\). They become three sections of the twist, with respective coordinates
\[
              X'_i=D(12z/s_i-4\kappa),\qquad
              Y'_i=(36\ell_i/s_i)zD^2 .
\]
These are a full basis after tensoring with \(\mathbb Q\). Here is the height calculation. Each section is disjoint from the zero section, with finite polynomial values on the appropriate charts. At \(z=0\) they pass through the old node \(X=-4\kappa,Y=0\) before resolution and meet the nonidentity component of \(I_2\); their coordinates \((X+4\kappa)/z=12/s_i\) separate them in the node blowup. At \(z=C\), the first blowup of the twist in \(X'=D X_1,Y'=D Y_1\) has the three node positions \(X_1=12C/s_i-4\kappa\), precisely the three distinct roots of the specialized smooth cubic. They separate the three sections into the three different nonidentity simple components of \(I_0^*\). At infinity their \(z^{-2}X_i'\) have distinct nonzero limits, so there is no intersection there. At any other point the differences \(X_i'-X_j'=12Dz(1/s_i-1/s_j)\) are nonzero. Thus each pair intersection is zero. The [height pairing and component table](https://arxiv.org/pdf/0907.0298#page=52) give local contributions \(1/2\) to every self/cross entry at \(I_2\), and self \(1\), cross \(1/2\) on the three nonidentity outer components of \(I_0^*\) (the corresponding entries of the inverse \(D_4\) Cartan matrix). Their Gram matrix is diagonal \(1/2\): \(2-1/2-1\) on the diagonal, \(1-1/2-1/2\) outside it. All three are independent in the geometric rank-three group.

Galois acts on this rational basis by the permutation of the \(s_i\)'s, with the sign of the matching \(\ell_i\), because changing \(Y_i'\) to \(-Y_i'\) is precisely section inversion. A nonzero invariant coefficient at a root requires that the full stabilizer of that root fix its \(\ell_i\); otherwise an element fixing that coordinate acts on it as minus one. Consequently existence of a rational binary section requires, for some root \(s_i\),
\[
                            \sqrt{\gamma/s_i}\in\mathbb Q(s_i).       \tag{1}
\]
Only necessity is used in the original label count.

## 2. Three arithmetic ways of satisfying (1)

**A rational root.** Every rational root \(s=s_i\) of \(s^3+4\kappa s=4(B+u)\) has one fixed reduced denominator \(D_s\), depending on \(B\) and not on the integer \(u\), if such a root exists. Indeed wherever \(v_p(s)<0\), the cubic term has the unique lowest valuation and \(3v_p(s)=v_p(4(B+u))<0\). The negative valuations on the right are independent of the integral shift \(u\). At other primes \(s\) is integral. This also proves \(D_s\) has polynomial height. If (1) holds, \(D_s s=h\,m^2\) for a fixed signed squarefree integer \(h\) (the squareclass of \(D_s\gamma\)) and \(m\in\mathbb Z\). Integrality of \(u\) gives
\[
             h^3 m^6+4\kappa h\,m^2D_s^2
                         \equiv 4B D_s^3\pmod{D_s^3}.
\]
Here \(4B D_s^3\) is an integer if any such root exists; both \(h\) and \(m\) are units at primes of \(D_s\). The derivative of the left side is a unit at all those \(p>3\). At \(p=2,3\) its valuation is exactly one: the first term has valuation one, the second larger, because \(p\mid D_s\). The fixed-degree root count and ordinary lifting (with a fixed extra initial precision at 2 and 3) give at most \(L\) root classes modulo \(D_s^3\).

All relevant \(s\)'s are in a real interval of length \(O_f(M)\). For any two of them the difference of their \(s^3+4\kappa s\) is \(O(M^3)\); its factor besides \(s-s'\) is \(s^2+ss'+s'^2+4\kappa\), at least \((s-s')^2/4-O_f(1)\). This uses the **width** of the old level window, even for a huge translating \(B\). Therefore \(m^2\) lies in an interval of length \(O(D_s M)\), and on each sign \(m\) ranges over an interval of length \(O((D_s M)^{1/2})\). In the \(L\) residue classes mod \(D_s^3\) this gives only \(L(1+M^{1/2})\) labels.

**A quadratic root orbit.** There is a leftover rational root \(s_0\), and the product of the two conjugate roots in the quadratic factor is \(s_0^2+4\kappa\). Taking the norm of \(\gamma/s_i\) in (1) shows this product is a rational square. The same fixed denominator \(D_s\) applies to \(s_0\), so \((D_s s_0)^2+4\kappa D_s^2\) is an integer square. Factoring the difference of these squares gives \(L\) choices, since \(\kappa\ne0\). No squareclass randomness is assumed for the actual pairs.

**An irreducible cubic orbit.** Then \(\ell=\sqrt{\gamma/s_i}\in\mathbb Q(s_i)\) has degree three. Its minimal polynomial and its distinct reflected polynomial factor
\[
 t^6-(\kappa\gamma/C)t^4-\gamma^3/(4C)
    =(t^3+p t^2+q t+r)(t^3-p t^2+q t-r)
\]
over \(\mathbb Q\). The resulting identities are \(q^2=2pr\), \(r^2=\gamma^3/(4C)\), \(2q-p^2=-4\kappa r^2/\gamma^2\). Here \(p,q,r\ne0\) since \(r,\kappa\ne0\). With \(w=q/p\), eliminating gives
\[
                         C=\frac{(\gamma^2-\kappa w^4)^2}{4\gamma w^6}. \tag{2}
\]
The requirement \(C-B\in\mathbb Z\) leaves only \(L\) such rational \(w\), irrespective of the real location of \(C\). Indeed at a prime write \(g=v_p(\gamma)\), \(k=v_p(\kappa)\), \(b_0=\min(0,v_p(B))\) (zero also if \(B=0\)), \(j=v_p(4)\), and \(v=v_p(w)\). One needs \(v_p(C)\ge b_0\). If \(2g<k+4v\), its valuation from (2) is \(3g-j-6v\); if \(2g>k+4v\), it is \(2k+2v-j-g\). These give upper and lower bounds on \(v\) respectively, with the opposite bound given by each strict comparison. In the equality case \(v\) is fixed by the comparison itself. Thus \(v=0\) outside the fixed prime support of \(\gamma,\kappa,\operatorname{den}(B),4\), and the number of choices at each supported prime is \(O(1+|g|+|k|+|b_0|+j)\). The product is subpower by the polynomial-height divisor bound. The sign and all valuations fix the rational \(w\), and hence \(u\).

Combining the three branches proves the claimed bound. This is an obstruction to **one exact shared quadratic increment formula**, not an impossibility of nonpure individual rational recuts, a higher-degree shift, or enlarged true score mass by some other construction. With both branch values finite the twist generically becomes a K3 surface rather than the rank-three rational surface used here, so the present basis argument does not transfer.


## 3. The unramified-infinity K3 alternative really occurs

It cannot be omitted by an absolute nonexistence argument. For \(P=t^2+t+1\), define actual rational functions
\[
          X=\frac{6t^2+12t}{P}-t-3+\frac1t,\qquad
          Y=\frac{-6t^2+6t}{P}+t+3-\frac1t .
\]
For the fixed nonpure \(f_\star(x)=x^3-54x\) a direct identity is
\[
          f_\star(X)+f_\star(Y)=54(t+t^{-1}-7).
\]
One check is to use the half-scale variables \(s=(X+Y)/2=9t/P\), \(d=(X-Y)/2=3t(2t+1)/P-t-3+1/t\), and \(\kappa_\star=-27/2\) before scaling: \(s^2+3d^2+4\kappa_\star=3P(t^2-7t+1)/t^2\), and the final scaling doubles the roots and multiplies scores by eight. The two poles \(0,\infty\) on the source are simple, so both branch values of the score map are finite and this is genuinely the other alternative. At \(t=2\) the roots are \(33/14,39/14\); multiplying by 14 gives the actual distinct positive integer pair \(33,39\) for the fixed \(x^3-10584x\), with true old score \(-666792\) and exact degree-two common-increment parameter \(148176(t+t^{-1}-5/2)\). This gives one genuine label, not a growing same-increment family.

The cyclotomic poles visible here also have a necessary geometric explanation for a simple-pole score map. At a pole of either raw coordinate whose residue field does **not** contain a primitive cube root of unity, cancellation of the cubic leading terms in a score with at most a simple pole forces equal raw pole orders \(m>0\) and opposite leading coefficients. Thus the difference \(d\) has pole order \(m\), while the sum \(s\) has strictly smaller pole order. In \(4L=s(s^2+3d^2+4\kappa)\) the second factor has pole order exactly \(2m\); to keep a regular score or merely a simple score pole the sum \(s\) must vanish at that place. Therefore a nonconstant sum \(s\) must have some pole at a place with residue field containing \(\mathbb Q(\sqrt{-3})\); if all raw poles were in residue fields without it, \(s\) would be regular everywhere and zero (the raw functions must have a pole since the score is nonconstant). In particular one cannot simulate this alternative just by polynomial or all-rational-pole raw families. This is not an upper bound for the remaining K3 family with genuine cyclotomic poles.
