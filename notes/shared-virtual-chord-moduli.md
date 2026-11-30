# Simultaneous virtual chords for two genuine horizontal defects

**Proved local structure, not a global upper.** Use the normalized integer
\(f(X)=X^3+kX\), fixed actual \(d\ne0\), and two true rich colours as in the
[endpoint-pinned power sieve](virtual-chord-centre-power-sieve.md). Put
\(a=H_i,\ b=H_j\), nonzero true ordinary levels. Exclude the usual scale
primes and \(2,3\). The two \(H\)-projections at fixed \(d\) have
power-small relative equality energy in their respective rich colours.
All algebraic identities below use the *normalized* \(d,H\).
Write \(G(h,z)=d-f(z)+f(z-h)\), \(N_h=h(4d-h^3-4kh)/3\).

## 1. A common-centre eliminant, with actual quantitative saving

For \(a,b\ne0\) put \(c=d/(ab)\). Define
\[
\begin{aligned}
 D(a,b)&=(ab)^2[a^2+b^2+c^2-ab-ac-bc+3k]\\
 &=a^2b^4-a^3b^3+(a^4+3ka^2-ad)b^2-a^2db+d^2 .
\end{aligned}
\]
When \(a,b,a-b\) are units in a field of characteristic not 2 or 3,
\(D=0\) is **equivalent** to two virtual chords of level \(d\) from
one centre with lengths \(a,b\). In fact
\[
 z=(a+b+c)/3,\qquad
 (X-a)(X-b)(X-c)=X^3-3zX^2+(3z^2+k)X-d=-G(X,z).
\]
Comparison of the middle coefficient is precisely \(D=0\); the reverse
implication follows by division of the monic cubic by its two distinct
linear factors and Vieta. Thus \(z\) is unique. Over a squarefree modulus
with the same units this holds componentwise via CRT. The third length \(c\)
is modular and need not be an integer or a length of \(A\).

The kernel \(D\) has the nonzero rational \(e\)-power-class estimate (1)
of the [endpoint note](virtual-chord-centre-power-sieve.md), now with the
actual equality energies \(E_a,E_b\) of the two horizontal projections:
the relative cost is \(O_{e,\eta}(M^\eta S^{-1/2})\), where
\(S=\min(K_i/\sqrt{E_a},K_j/\sqrt{E_b})\). Separate nonzero
polynomial-height vertex twists are allowed. To verify the complete
operator input, set
\[
 V(a)=a^3+4ka-4d,\quad
 W(a)=a^6+6ka^4-2da^3+9k^2a^2+6dka+d^2.
\]
The exact quartic discriminant is
\(\operatorname{disc}_b D=9a^6d^2 V(a)^2W(a)\).
This follows by expanding the determinant for
\(\operatorname{Res}_b(D,\partial_bD)/a^2\).
At any prime outside \(6d\) only boundedly many \(a\)'s are exceptional
(degrees are fixed and \(V,W\) monic). Every good row has four simple
roots. Its monic \(b^3\)-coefficient is \(-a\), so two distinct good rows
cannot have the same roots. The ratio has a simple zero or pole;
the complete Weil/\(TT^*\) bound and two-prime CRT calculation in the
endpoint note apply unchanged. For \(D=0\) as an integer the fraction
is at most \(4\sqrt{E_b}/K_j\) after fixing \(a\), since there are
at most four rational \(b\)'s and one label has mass at most \(\sqrt{E_b}\).

Consequently at fixed arity one may demand a large private squarefree
\(m_D\ge n^\tau\) dividing the odd-valuation part of the actual \(D\).
Here and below use independent choices in each rich bank, conditional
on the colours, the divisor-menu argument with separate masks, and the
fixed-arity union bound in the [direction note](true-length-area-power-classes.md#3-private-squarefree-direction-moduli-on-every-fixed-small-graph).
A finite set of zero vertex tags, or \(M^{o(1)}\) forbidden integer values
of one \(H\), can be removed first at cost \(M^{o(1)}\sqrt{E_H}/K\).
Take the positive sample exponent small relative to these savings.
One can exclude \(3d\,abN_aN_b\) and the two single-endpoint tags
\[
                 T(a)=(a^3-d)^2+3ka^4,\qquad T(b).
\]
These polynomials have at most six integer roots each. At every prime
of \(m_D\), all three \(a,b,c\) are then pairwise distinct:
\(a=b\) on \(D=0\) forces \(D(a,a)=T(a)=0\); \(a=c\) forces
\(b=d/a^2\) and \((a-b)^2+3k=0\), again \(T(a)=0\); likewise for \(b=c\).
Both actual \(N_a,N_b\) are simultaneously **unit squares with compatible
roots at that same centre**:
\[
        N_a=a^2(2z-a)^2,\qquad N_b=b^2(2z-b)^2\pmod {m_D}.
\]
For \(k=0\) the real quadratic form
\((a-c)^2-(a-c)(b-c)+(b-c)^2\) is positive unless all three are equal:
there is *no* common exact rational or real centre for distinct real
nonzero \(a,b\). At any of the fresh primes the unit ratio
\((a-c)/(b-c)\) satisfies \(r^2-r+1=0\), hence has order six.
In particular every prime of \(m_D\) splits in the Eisenstein field
and is \(1\bmod3\). This is a forced local shared centre, not an
integer lift.

## 2. The common unordered pair of endpoint scores

If \(G(h,z)=0\), then \(f(z)+f(h-z)=d\). Their product depends only
on \(h\): with \(w_h=(h^3+kh-d)/(3h)=z(h-z)\), set
\[
 J(h)=w_h[(w_h-k)^2+kh^2].
\]
Then \(J(h)=f(z)f(h-z)\). In particular all virtual lengths having a
given unordered pair of endpoint scores belong to a set of at most
\(3\cdot3=9\) lengths over any field of characteristic \(>3\):
choose one preimage of each score and add. This also explains why
successive sharing of centres in any chain preserves the unordered
score pair, not necessarily either endpoint. A direct expansion gives
\[
\begin{aligned}
 27a^3b^3[J(a)-J(b)]&=(a-b)D(a,b)L(a,b),\\
 L(a,b)&=[ab(a+b)+d](a^2+ab+b^2)+3kab(a+b),\\
 d^2-4J(h)&=(N_h/h^2)\big[(2h^3+2kh+d)/(3h)\big]^2 .
\end{aligned}
\]
The last line follows from
\(f(z)-f(h-z)=(2z-h)(h^2-w_h+k)\) and is an identity of
rational functions, not an assumption that \(G\) has an integer root.

The second quartic \(L\) *also* has the two-bank estimate of §1,
independently of the factorization of \(L\) over the rationals.
Its leading coefficient is \(a\), its monic \(b^3\)-coefficient is
\(2a\), and an expansion gives
\[
 \operatorname{disc}_bL=-3a^3V(a)W(a)^2,\qquad
 \operatorname{Res}_b(D,L)=9a^4d^2(2a^3+2ka+d)^2 T(a)^2 .
\]
These are respectively \(\operatorname{Res}(L,\partial_bL)/a\) and
the Sylvester determinant. They yield the same good-row test and also
a *single-endpoint* list outside which the fresh \(m_D,m_L\) on the same
edge are coprime. Exact \(L=0\) is handled by the same four-root estimate.
At \(\pi\mid m_L\) the common ordered pair of compatible root coordinates
in §1 need not exist: the score discriminants agree, so after exclusion
of \(3abN_aN_b(2a^3+2ka+d)(2b^3+2kb+d)\) the **ratio**
\(N_a/N_b\) is a unit square. The unordered score pair may live in a
quadratic extension. At primes avoiding \(a-b\), a shared centre would
force \(D=0\), which was excluded. To ensure \(a-b\) is a unit on
\(m_L\), also exclude \(L(a,a)=3a^2(2a^3+2ka+d)\).

For pure cubes one can single out \(U(a,b)=ab(a+b)+d\), a factor of
\(L\). For \(U\) itself row \(a\ne0\) is quadratic in \(b\); the monic
linear coefficient is \(a\), discriminant \(a(a^3-4d)\), and the same
sieve gives a large private squarefree \(m_U\) dividing \(U\) of odd
valuation. This is a refinement of \(m_L\), **not** an independent
modulus coprime to \(L\). At each prime of \(m_U\) we have \(c=-a-b\),
and
\[
 w=w_a=w_b=w_c=(a^2+ab+b^2)/3,\qquad
       (X-a)(X-b)(X-c)=X^3-3wX-d.
\]
Exclude \(a,b,a^3-d,b^3-d,2a^3+d,2b^3+d,a^3-4d,b^3-4d\):
these are single-vertex tags, after discarding their finitely many
exact zero inputs. Then \(a,b,c\) are distinct: \(a=b\) gives
\(2a^3+d=0\), \(a=c\) gives \(b=-2a,\ d=-2a^3\), and similarly for \(b=c\).
The discriminant identity gives
\[
 -27(d^2-4w^3)=(a-b)^2(a-c)^2(b-c)^2 .
\]
Since \(J(h)=w_h^3\), each of \(N_a,N_b\) has exactly the local
squareclass of **\(-3\)** at each such prime. Thus they are both
nonsquares at any \(\pi\equiv2\bmod3\) among these primes, unlike
the \(D\)-mark where they are both squares. We do **not** infer that
\(m_U\) must have a prime \(2\bmod3\), still less a large such prime.

## 3. Compatibility with actual-endpoint marks on the same edge

There is no need to assume independence of \(D(a,b)\) and the mixed
value \(G(a,x_j)\) for a true endpoint \(x_j\). Where \(D=0\), let
\(z\) be the common centre of §1. If \(G(a,x_j)=0\) too, the quadratic
in \(X\) has its two roots \(z,a-z\). Either \(x_j=z\), giving
\(G(b,x_j)=0\), or \(x_j=a-z\), giving \(f(z)=d-f(x_j)\) and
\[
       \operatorname{Res}_Y\big(G(b,Y),\,f(Y)-d+f(x_j)\big)=0
                      \pmod\pi .
\]
Both are \(j\)-only exclusions. Equivalently, the factorization via \(J\)
supplies a common single-vertex exclusion working for **either** \(D\)
**or** \(L\) (and hence \(U\) for pure cubes): if \(J(a)=J(b)\) and
\(G(a,x_j)=0\), necessarily \(J(b)=f(x_j)(d-f(x_j))\).
Use the numerator of the rational difference as a tag, already excluding
the fixed denominator primes.

The possible *integer* zeros of these vertex tags need not be assumed
rare: they are removable. Exclude all nonzero \(b\mid d\) and all
\(b\) with \(2b^3+2kb+d=0\), only \(M^{o(1)}\) possible levels,
and symmetrically on the other side. If the displayed resultant vanishes
over \(\mathbb Q\), a common algebraic \(Y\) satisfies
\(G(b,Y)=0,\ f(Y)\in\mathbb Z\). If the \(J\)-tag vanishes the same
conclusion follows: for either root \(Y\) of \(G(b,Y)\), \(f(Y)\) is
one of the two integers \(f(x_j),d-f(x_j)\). On that quadratic
\[
 3 f(Y)=(2b^2+2k+d/b)Y+d-b^3-kb .
\]
The remaining nonzero coefficient forces \(Y\in\mathbb Q\); the monic
equation for \(f(Y)\) forces \(Y\in\mathbb Z\). Therefore \(b\mid d\),
excluded. The exact equality \(G(b,x_j)=0\) likewise forces \(b\mid d\).
This works for all four endpoint roles. We can thus make each of
\(m_D,m_L\) (or \(m_D,m_U\)) simultaneously coprime to the same-edge
actual endpoint-pinned marks in either direction *whenever those marks
have been extracted*. It does not settle mutual coprimality between the
two opposite endpoint-pinned arrows. Nor does any of this put a virtual
centre or mate in the integer set \(A\), or prove a contradiction for
the original residual.

[Exact symbolic and finite-field checks](../experiments/shared_virtual_chord_checks.py) verify the two discriminants, the same-edge resultant, the rational identities, and the local centre and pure-class statements on small primes. The same fixture pair as in the earlier direction test, at exact \(d=17672275\), gives a common virtual centre modulo \(1692949\) and both named classes nonsquare modulo \(131\). They are sanity checks, not the sparse upper-bound proof. The cleared product identities build in [Lean](../GoldbachResearch/CrossedNormResultantAlgebra.lean).

## 4. Two norm certificates and the entire residual splitting pattern

There are direct integer norm witnesses behind the two same-edge marks:
\[
\begin{aligned}
 4D&=(a^2b-2ab^2-2d)^2-9b^2N_a,\\
 4aL&=\big[a(2b^2+2ab+a^2+3k)+d\big]^2-W(a),\\
 4aU&=[a(a+2b)]^2+3N_a \quad(k=0).
\end{aligned}
\]
Expansion verifies these and the versions with \(a,b\) reversed. Thus
at an \(L\)-prime, besides the unit-square ratio \(N_a/N_b\), **both**
\(W(a)\) and \(W(b)\) are unit squares upon excluding their zeros. This
is nontrivial for general \(k\); when \(k=0\), \(W(h)=(h^3-d)^2\)
identically.

In fact at a good \(L\)-prime \(\pi\) the separable sextic
\[
                 P(X)=f(X)^2-df(X)+J(a)
\]
has just two possible factorization types over \(\mathbb F_\pi\):
**six distinct linear factors** if \(N_a\) is a square, or **three
distinct irreducible quadratic factors** otherwise. In addition to
the preceding unit tags exclude the numerator of
\[
 B(a)=(4k^3)^2+108k^3(d^2-2J(a))+729J(a)^2 .
\]
If \(s,t\) are the complementary scores, then
\(B(a)=(4k^3+27s^2)(4k^3+27t^2)\); its exclusion makes both
\(f(X)-s\) and \(f(X)-t\) separable. The integer zero case is removable
at bounded cost in the number of horizontal values: \(J(h)\) is a
nonconstant degree-nine rational function (its numerator as given
in §2 has leading degree nine and is nonzero at zero), and the
displayed quadratic polynomial in \(J\) has nonzero leading coefficient.
Hence its numerator vanishes for at most 18 nonzero rational \(h\)'s.
If needed the corresponding height-bounded tag at \(b\) can be excluded
as well. Remove \(W(a),W(b)\) zeros by their degree-six bounds.

Indeed \(\pi\nmid3abN_aN_b\) and the two coefficients
\(2h^3+2kh+d\) are units. The two roots of \(G(h,Y)\), for \(h=a,b\),
are distinct in the field of at most quadratic degree and have distinct
scores: on that quadratic the formula for \(3f(Y)\) in §3 is affine
with unit slope. Since \(J(a)=J(b)\), in each pair these scores are
the same \(s,t\), in some order. Each score therefore has *two distinct*
preimages from the two pairs, not just the same endpoint repeated: sharing
one would give \(D=0\) since \(a-b\) is a unit. The third preimage of
each score also lies in that field by Vieta; all six roots are distinct
since \(s\ne t\) and \(B(a)\ne0\). If \(N_a\) is square then so is \(N_b\),
and all these constructions are in \(\mathbb F_\pi\). If nonsquare, the
two endpoints for \(a\) are exchanged by Frobenius, and because their
scores are distinct these too are exchanged; neither score belongs to
\(\mathbb F_\pi\). Thus no root of \(P\) belongs to the ground field,
but all six belong to its quadratic extension. This proves the claimed
types. There is no claim that both types occur on each private modulus.
