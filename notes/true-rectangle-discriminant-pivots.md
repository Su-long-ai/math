# Actual rectangle discriminant pivots and target-scale resonance cuts

This starts from the two real own-\(p\) and native-\(q\) pairings in
the [fourth-bank comparison](paired-score-same-sign-length-ratio-fourth-cut.md).
It gives unconditional bounds on the genuinely homogeneous side
resonance and on both entire actual diagonal resonances. It also supplies four divisor-thin coordinate
pivots outside their exact resonances. It does not give a small
generic two-coordinate menu, nor an upper for the remaining
four-distinct signed mean.

Use an integral depressed cubic \(f(x)=x^3+kx\), with polynomial-height
\(k\) and a common nonzero-sign monotone piece of actual roots.
In the true marked fourth comparison take \(M\asymp n^2\),
\(P=n^a,\ Q=n^b\), \(b=1/2+\beta\), and the genuine \(p,q,pq\)-light
caps. Each named row bank of actual nonzero \(q\)-chords has mass
\(W\ll M^\eta n^2/(P^2Q)\). The fourth-scale benchmark is
\(B_4=n^{6+2\delta}/(P^5Q^4)\).

## 1. The discriminant and four exact pivots

Write the four genuine corners as
\[
 x_{00}=z,\quad x_{10}=z+u,\quad x_{01}=z+v,\quad
 x_{11}=z+u+v+w .
\]
The two actual own-\(p\) directions are \(u,u+w\), and the
two actual native-\(q\) directions are \(v,v+w\).
Thus \(p\mid u,u+w,\ q\mid v,v+w\), so \(pq\mid w\).
All four directions are nonzero. The exact signed square
score is \(D=f(x_{11})+f(x_{00})-f(x_{10})-f(x_{01})\).
Pinning the other two whole true \(q\)-chords in a fourth
tuple fixes this exact \(D\), not just a residue. The sector
\(D=0\) is already cheap by the two nonzero binary divisor
bounds; below assume \(D\ne0\).

The exact expansion is
\[
 D=3uv(2z+u+v)
   +w[3(z+u+v)^2+3(z+u+v)w+w^2+k].
\]
Put \(X=2z+u+v+w\) and
\(Z=3w(X+u+v)+6uv\).
Completing the square in \(X\) gives
\[
 Z^2=\Delta=36u(u+w)v(v+w)+12Dw-12kw^2-3w^4.       \tag{1}
\]
When \(w=0\), the genuine parallelogram equation
\(D=3uv(2z+u+v)\) is divisor-thin for fixed nonzero \(D\).
Hence this entire fourth sector costs \(O(M^\eta n^4/(P Q))\)
after exposing the other two actual chords and summing rows
and labels. This uses no claim about generic small \(w\).

For \(w\ne0\) there are four useful pivots:

* Fix the genuine \((w,u)\). Then
  \[
    Z^2-9u(u+w)(2v+w)^2=C_u,\qquad
    C_u=3w[4D-w(w^2+3u(u+w)+4k)].
  \]
  For \(C_u\ne0\) the uniform nonzero binary norm bound
  gives divisor-many \((Z,v)\); hence \(z\) is fixed by (1).
  The same holds fixing \((w,v)\) with \(C_v\) defined
  by exchanging \(u,v\).
* Fix the genuine \((w,t)\), \(t=u-v=x_{10}-x_{01}\).
  Let \(L_0=u(v+w)\), \(L_1=v(u+w)\).
  Their difference is \(w t\), and their product is
  \(u(u+w)v(v+w)\). Thus
  \[
     [Z-3(L_0+L_1)][Z+3(L_0+L_1)]
        =C_t,\qquad C_t=3w[4D-w(w^2+3t^2+4k)].       \tag{2}
  \]
  For a fixed nonzero \(C_t\), divisors fix \(Z,L_0+L_1\);
  the latter is a quadratic in \(v\) with \(u=v+t\),
  hence has at most two lifts.
* Fix the other genuine diagonal \(s=u+v+w=x_{11}-x_{00}\)
  along with \(w\). Use \(L_0=uv,\ L_1=(u+w)(v+w)\),
  whose difference is \(-ws\). This gives exactly (2)
  with \(s\) in place of \(t\). After the divisor step,
  \(u+v=s-w\) and \(uv\) are determined.

All these are actual bounded integers of polynomial height.
The divisor conclusions apply after the real pinned \(D\),
without an auxiliary modular score replacement. The signs
of \(u,v,w,D\) are arbitrary.

For example, if after those pins there are at most \(J\)
supplied \((w,v)\) pairs in the nonresonant sector, its
total fourth contribution is \(O(M^\eta Jn^4/(P Q))\).
True intervals of widths \(U_w,U_v\) suffice with
\[
 J=O\bigl((1+U_w/(P Q))(1+U_v/(P Q))\bigr),
\]
since \(w\) is on the \(pq\)-pitch and \(v\) lies in the
fixed native \(q\)-class and specified \(p\)-difference class.
For a diagonal pivot, without an additional true \(q\)
row tab, its diagonal interval has only the known \(p\)-pitch.
The needed menu size is
\(J\ll n^{2+2\delta-\xi}/(P^4Q^3)\) with strict margin.
In particular the formula cannot be used by fixing \(w\)
for free or treating its possible values as a subpower list.

## 2. The whole homogeneous side resonance is absolutely cheap

Let \(S_1=x_{00}+x_{10}=2z+u\) and
\(S_2=x_{01}+x_{11}=2z+2v+u+w\). Then
\[
 4D=\Phi_k(u+w)-\Phi_k(u)
       +3[(u+w)S_2^2-uS_1^2],\qquad \Phi_k(t)=t^3+4kt.
\]
For \(w\ne0\), \(C_u=0\) is consequently the actual
homogeneous center identity
\((u+w)S_2^2=uS_1^2\).
The two real centers have the same nonzero sign.
Write the actual lengths as \(u=g i^2,\ u+w=g j^2\),
with \(g\ne0\) signed and positive coprime integers \(i,j\);
then \(S_1=jT,S_2=iT\) for signed integer \(T\).
Expose just the first whole actual own-\(p\) chord,
which fixes \(u,S_1\) in at most \(n^2\) ways.
The conditions \(i^2\mid |u|\), \(j\mid |S_1|\) leave
divisor-many choices, and they determine the second
actual chord completely. Only after completion attach
\(p,q\) from genuine nonzero marked gaps, at bounded
prime-band multiplicity. Thus **all** these native
side-resonant rectangles have total \(O(M^\eta n^2)\),
even when their scalar score is not pinned uniformly.
The same argument applies to \(C_v=0\) using the two
actual native-\(q\) chords first.

For each such rectangle at its true score \(D\), the
other square of the folded fourth tuple costs \(O(M^\eta W)\):
choose one whole true bank chord and complete the
remaining nonzero difference by exact divisors.
Thus the entire side-resonant fourth count is
\[
                 O(M^\eta n^4/(P^2Q)).
\]
The ratio to \(B_4\) is at most
\(M^\eta P^3Q^3/n^{2+2\delta}\), power-small in the
usual small-parameter window. The assertion does not
need a high ordinary gcd or promote the actual
depth-one native \(q\)-contacts.

## 3. Diagonal resonance and a true modular pitch

Put \(A=x_{00}+x_{11}\), \(B=x_{10}+x_{01}\), so \(A=B+w\).
Their signed gaps are \(s,t\) as above. The exact score
identity gives
\[
          4D=A^3+3As^2+4kA-B^3-3Bt^2-4kB .
\]
For \(w\ne0\), \(C_t=0\) is equivalent to
\(s^2+wB=t^2\) since \(A\ne0\):
subtract \(w(w^2+3t^2+4k)\), then divide the result
by \(3A\). Thus first expose the actual two negative
diagonal roots, fixing \(B,t\) in \(n^2\) ways.
Necessarily \(s^2\equiv t^2\bmod |B|\), and then
\(w=(t^2-s^2)/B\) and \(A=B+w\) determine the actual
other two roots. The mirror case \(C_s=0\) similarly
uses \(t^2=s^2+wA\) after exposing the other diagonal,
since \(B\ne0\).

At a pinned \(D\ne0\), the equality
\(4D=w(w^2+3t^2+4k)\) also gives \(w\) from signed divisors
and then at most two \(t\)'s for each choice. Hence the
fixed-level cap is \(O(M^\eta\max_t r_A(t))\), where
\(r_A(t)\) is the count of actual ordered differences.
Indeed for each such real pair at the given \(t\), its
sum \(B\) fixes \(s^2=t^2-wB\).
This naive fixed-level cap can still be of order \(n\);
the following global argument instead gives the needed
fourth budget.

Put
\[
 \rho=\rho(B,t)
    :=\prod_{\ell^e\Vert |B|}
           \ell^{\min(v_\ell(t),\lfloor e/2\rfloor)}.
\]
The solutions to \(s^2\equiv t^2\bmod |B|\) lie in
divisor-many residue classes of pitch \(|B|/\rho\).
For \(\ell^e\Vert |B|\), if \(2v_\ell(t)\ge e\) the
solution lies in the zero class modulo
\(\ell^{\lceil e/2\rceil}\). Otherwise it has
\(v_\ell(s)=v_\ell(t)\), and the remaining unit-square-root
congruence has at most four classes modulo
\(\ell^{e-2v_\ell(t)}\); the pitch for \(s\) is then
\(\ell^{e-v_\ell(t)}\).
Combining gives the stated pitch, with
\(\rho\mid B,t\) and \(\rho^2\mid B\).
At a fixed genuine \(q\) and differing native
derivatives, \(B,t\) are both \(q\)-units
(\(f'(x_{10})-f'(x_{01})=3Bt\)).
The simultaneous native \(s\equiv t\bmod q\) is then
independent of the square pitch. It is not needed
for the global bound; \(q\) is not known from the
exposed negative pair alone.

Crucially the real root sign implies
\[
 |s|^2=t^2-wB <t^2+B^2\le2B^2 .
\]
Indeed \(A=B+w\) has the same nonzero sign as \(B\),
so \(wB>-B^2\), and the two real negative-diagonal
roots have the same sign, so \(|t|\le |B|\).
Thus each actual pair with that \((B,t)\) has
only \(O(M^\eta(1+\rho))\) possible integer \(s\)'s
in its true range, without any \(M/|B|\) factor.

Now dyadicize \(\rho\asymp L\le O(\sqrt M)\).
Write the two already exposed actual roots as \(b,c\),
so \(B=b+c,t=b-c\).
There are at most \(n^2\) such pairs; also there
are at most \(O(M^\eta n(1+M/L^2))\).
For the latter, choose \(b\). Then \(\rho\mid 2b\)
gives divisor-many \(\rho\)'s, and
\(c\equiv-b\bmod\rho^2\) leaves
\(O(1+M/L^2)\) possible bounded integers.
Therefore the actual raw count at this dyadic scale
is bounded by
\[
   O\!\left(M^\eta \min\{n^2,n(1+M/L^2)\}(1+L)\right).
\]
For \(L\le\sqrt n\), use \(n^2(1+L)\); for
\(\sqrt n\le L\ll n\), use
\(O(nL+n^3/L)\). Both are \(O(n^{5/2})\).
Summing the scales and attaching the true labels **after**
all four roots are recovered gives
\(O(M^\eta n^{5/2})\) total diagonal-resonant rectangles.
No lower bound on \(|B|\), no restriction on its gcd,
and no extra \(Q\)-label summation is used.
The symmetric argument applies to \(C_s=0\).

Thus either full diagonal-resonant sector contributes at most
\[
                  O(M^\eta n^{9/2}/(P^2 Q))
\]
to the actual folded fourth count. This is power-small
against \(B_4\) when \(3a+3\beta<2\delta\) with a strict
margin. The unrestricted nonresonant range remains open.

All of these actual exact positive subcounts may be
subtracted before phase masks. If desired, their
signed joint-minor versions use the tuple-level
transfer in the preceding paired-score note, with
raw \(W^4\) before total scalar equality. There is
no absolute pointwise cutoff on the four aliases.

## 4. Exact holdouts

For a side-resonant family with growing \(p,q\), take
\(i=2q+1,\ j=q+1\), \(g>0\) an even multiple of \(p\)
and a \(q\)-unit, and choose even positive \(T\asymp gq\)
with a sufficiently large constant factor. The two
real \(p\)-chords have respective lengths
\(g i^2,g j^2\) and centers \(jT,iT\).
Thus their homogeneous center norm is exactly zero,
and their score difference \(D\) is independent of \(T\).
The two native \(q\)-gaps are
\(q[T+g(i+j)]/2,\ q[T-g(i+j)]/2\); they have exact
depth one if \(q\nmid T\pm g(i+j)\).
Also take \(q\nmid T,\ p\nmid T\).
Then the two true \(p\)-rows are distinct units
\(jT/2,iT/2\bmod p\); the two native derivative classes
are distinct for pure cubes because the actual root
row difference and sum are \(q\)-units.
Choose two separated positive values \(T_1,T_2\)
congruent modulo \(p\), avoiding the same bounded
forbidden \(q\)-residues. Their eight actual roots
are distinct, their pure cube square scores equal,
and their opposite-gap resultants
\[
 R(T)=g^2i^2j^2\,\frac{q^2}{4}[T^2-g^2(i+j)^2]
\]
are different. This has zero whole ordinary defect
across the two squares, not an original primitive
residual witness. One may take \(g\asymp N^2/Q^2\)
at the actual critical height when \(a+2b<2\), with
the genuine single-depth native directions unchanged.

For the diagonal-resonant cut, the real integer
corners \((293,283,40,145)\) in \((00,10,01,11)\)
order have \(p=5,q=23\),
\(B=323,\ t=243,\ s=-148,\ w=115\) and
\(s^2+wB=t^2,\ \gcd(B,t)=1\).
The actual native \(q\)-gaps \(-253,-138\) both have
exact depth one and the two noncritical pure cube
derivatives are distinct. Switching the two signs
by reversing the own-\(p\) direction gives the mirror
diagonal case without altering any true depth.
The [integer regression](../experiments/true_rectangle_discriminant_checks.py)
checks all four pivot identities, both exact resonances
and their sign reversals, and the growing-family
off-diagonal resultant.
