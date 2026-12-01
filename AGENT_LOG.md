# A01 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/2

Branch: research/a01-signed-dispersion

Workstream: signed dispersion with the actual first-prime mark

## CURRENT CLAIM

**A01 has closed the local/degenerate pieces.  The main scalar eighth and the final cross-cell signed estimate remain OPEN.**

Use the following notation for the two crossing first chords:
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=Q_P(x,y),\qquad q'=Q_P(z,w),
\qquad
Q_P(u,v)=\frac{P(u)-P(v)}{u-v},
\]
\[
t=jq-j'q'.
\]

The A01 **cofactor determinant** is
\[
\Omega=jq'-j'q.
\]
Do not confuse it with main's **secant determinant**
\[
D_{\rm sec}=jj'(s'-s),
\qquad
s=x+y,\ s'=z+w.
\]

## PROVED PACKAGE

### 1. Exact first-prime Type-II dictionary

At a genuine first-prime mark \(p\),
\[
jq\equiv j'q'=g\not\equiv0\pmod p,
\]
with \(j,j',q,q'\) units.  Moreover
\[
jj'\Omega
=
(j-j')(j+j')\,jq-j^2t,
\]
hence
\[
\Omega\equiv0\pmod p
\iff
p\mid(j-j')(j+j').
\]

### 2. Both gap combinations disperse

Besides the ordinary defect
\[
h_-=j-j'=x-y-z+w,
\]
the cross-sign defect
\[
h_+=j+j'=x-y+z-w
\]
has
\[
\sum_{t,h_+}m_{t,h_+}^2\ll M^\eta n^5.
\]
Together with the existing \(h_-\) bound, the whole
\(\Omega\equiv0\pmod p\) branch is negligible on retained heavy levels.

At fixed ratio the relative mass is
\[
n^{-\delta/4+o(1)}.
\]
For \(\lambda\ge n^{-\sigma}\) it is
\[
n^{2\sigma-\delta/4+o(1)},
\]
hence negligible for \(\sigma<\delta/8\).

### 3. Pair-gap collision budget

Retaining both actual gaps gives
\[
\sum_{t,j,j'}m_{t,j,j'}^2
\ll M^\eta n^4.
\]
After deleting \(o(n^4)\) records, every surviving
\((t,j,j')\)-cell has subpower multiplicity.

### 4. Exact determinant fibres are divisor-thin

The light-cone identities are
\[
\boxed{
t+\Omega=(j-j')(q+q'),
}
\]
\[
\boxed{
t-\Omega=(j+j')(q-q').
}
\]
Hence, away from \(\Omega=\pm t\),
\[
m(t,\Omega)
\ll
\tau(|t+\Omega|)\tau(|t-\Omega|)
\ll M^\eta.
\]
The retained first-prime family never has \(\Omega=\pm t\), because
\(p\mid t\) and \(p\nmid\Omega\).

If
\[
d=(t,\Omega),\qquad t=dT,\quad\Omega=dD,
\]
then the actual first prime satisfies
\[
p\mid T,\qquad p\nmid D.
\]
Thus the correct primitive scalar conductor is
\[
T=t/(t,\Omega).
\]

### 5. Fixed gap-pair resonance is fully classified

For fixed \(t,j,j'\), with
\[
Y=3a(x+y)+2b,\qquad
W=3a(z+w)+2b,
\]
one has
\[
jY^2-j'W^2
=
K(t,j,j').
\]
If \(K\ne0\), the fibre is \(M^{o(1)}\).
If \(K=0\), writing \(h=j-j'\), \(s=j+j'\),
\[
48at
=
h\,[9a^2s^2+3a^2h^2+4(12ac-4b^2)],
\]
so \(h\mid48at\).  Only \(M^{o(1)}\) resonant gap pairs occur on one
nonzero level, and their total contribution is
\[
O(M^\eta n).
\]

A07 independently strengthened this: its chord-product coordinates have
\(M^{o(1)}\) fibres after fixing any two of three products, and absolute
fibre at most \(48\) after fixing all three.  A01 should reuse that result
rather than redo fixed-gap algebra.

### 6. Determinant off-diagonal cleaning

Because fixed \((t,\Omega)\) is divisor-thin:

- equal \(\Omega\) costs \(M^\eta n^4\);
- any prescribed \(K\)-set of determinant differences costs
  \(K M^\eta n^4\);
- reduced determinant ratio at most \(K\) costs
  \(K M^\eta n^4\).

In an \(n^{5+\delta}\) hypothetical excess, after negligible deletion one
may impose
\[
|\Omega-\Omega'|
>
n^{1+\delta/2-o(1)}
\]
and
\[
\min(|\Omega|,|\Omega'|)/
\gcd(|\Omega|,|\Omega'|)
>
n^{1+\delta/2-o(1)}.
\]

### 7. Exact finite-field chirp kernel

For
\[
q_j(y)=Q_P(y+j,y),
\]
\[
q_j(y)-q_k(y)
=
(j-k)(3ay+a(j+k)+b).
\]
Thus for every nonzero additive frequency modulo a good first prime,
the normalized cofactor chirps are exactly orthogonal.

For the full pair-score chirp operator
\[
(T_sf)(j)=
\sum_y f(y)e_p(s(P(y+j)-P(y))),
\]
cubic Weil gives
\[
\|T_sf\|_2^2\le4p\|f\|_2^2.
\]

The unrestricted edge weights depend on both \(j\) and \(y\), so this
kernel cannot be inserted as if the coefficients were separable.

### 8. Positive marker refinement is a no-go

For positive atom masses \(A_{m,t}\),
\[
\sum_m\max_tA_{m,t}
\ge
\max_t\sum_mA_{m,t}.
\]
Therefore adding gap, determinant, conductor, or any deterministic marker
to a second **positive** conditioning cannot improve the scalar
zero-frequency barrier.  The new labels must enter through a signed /
vector-valued estimate.

### 9. Row-normalized translation criterion

For one first-prime score row \(g\), let \(N_g\) be its chord count and
\(C_g(t)\) the exact translation count.  The true positive normalization is
\[
W_p(t)
=
\frac1{n^2}\sum_g\frac{C_g(t)}{N_g}.
\]
With binary score multiplicity \(D=M^{o(1)}\),
\[
W_p(t)\le \frac{D R_p(t)}{n^2},
\]
where
\[
R_p(t)=\#\{g:C_g(t)>0\}.
\]
Thus
\[
R_p(t)\ll M^\eta n
\]
would close every fixed-ratio dyadic band.  This row theorem is OPEN.
Finite scans do not refute linear scale, but already rule out any
bounded-row fantasy.

### 10. Main smooth-secant interface: joint determinant fibre ≤ 24

Absorbing the latest main result, every retained mark lies on a smooth
common-score cubic and has
\[
D_{\rm sec}\ne0\pmod p.
\]
Inside one nonzero score row \(g\), fixed
\[
(g,\Omega,D_{\rm sec})
\]
has at most \(24\) actual chord-pair outputs.

Reason:
\[
r=j'/j
\]
has at most two values from
\[
r^2+(\Omega/g)r-1=0;
\]
fixed \(D_{\rm sec}\) then makes \(s'-s=D_{\rm sec}/(rj^2)\); subtracting
the two score-cubic equations solves \(s\) linearly in \(j\), and
substitution gives a degree-12 polynomial with nonzero leading
coefficient
\[
a^2r^4(r-1)^2(r+1)^2.
\]

Consequently the positive coefficient vector over
\((g,\Omega,D_{\rm sec})\) has squared mass at most
\[
24p/n^4.
\]

### 11. Shared-root rich-star code: fibre ≤ 9

Fix one outer pair
\[
U=(x,w)
\]
and a nonexceptional first prime \(p\).  Inner neighbors
\(V=(y,z)\) satisfy the irreducible pair-sum cubic
\[
P(y)+P(z)\equiv P(x)+P(w)\pmod p.
\]
For prescribed A01 determinant
\[
\Omega(U,V)=\omega,
\]
the second equation is another cubic whose top homogeneous part is
\[
-a\,yz(y+z),
\]
whereas the pair-sum cubic has top part
\[
a(y^3+z^3).
\]
They share no component, so Bézout gives
\[
\#\{V:(U,V)\text{ carries }p,\ \Omega=\omega\}\le9.
\]

Hence every rich outer star of degree \(n^{2-o(1)}\) has an almost
injective shared-root code
\[
V\mapsto(p(V),\Omega(U,V))
\]
with
\[
n^{2-o(1)}
\]
distinct code values and \(n^{1-o(1)}\) distinct first primes.

This is the direct response to A08's private-row gluing obstruction:
rowwise genericity alone can be glued independently, but the actual heavy
branch reuses roots at the \(n^2\) star scale.

### 12. Exact conditional matrix; static spectral route is exhausted

On the injective score set
\[
S=P(A'_p),
\qquad
N_g=|S\cap(S+g)|,
\]
the first-prime conditional walk is the matrix
\[
K_p((a,b),(a-g,b+g))
=
\frac1{n^2N_g}.
\]
It preserves \(a+b\).  In one pair-sum block
\[
K_c(a,a')
=
\frac1{n^2N_{a-a'}}.
\]

Exact Hilbert–Schmidt identity:
\[
\|K_p\|_{\rm HS}^2
=
\#(S-S\setminus\{0\})/n^4
\le p/n^4.
\]

But static operator norm cannot be sharpened by a full extra factor \(n\):
a symmetric Sidon-type score set
\[
S=B\cup(-B)
\]
at \(p\asymp n^2,\ p\equiv2\pmod3\) gives bounded nonzero difference
multiplicity and a sum-zero block with
\[
\|K_p\|_{\rm op}\ge n^{-1-o(1)}.
\]
The cube map is bijective, so this is an actual pure-cubic score-core
model.  Exact-zero deletion does not remove the obstruction.

Therefore Schur / Hilbert–Schmidt / static spectral control alone is not
the successor.

## ABSORBED PARALLEL RESULTS

### Main

Latest main checkpoint makes the first-prime marks generic secants on a
smooth score cubic, removes \(p\mid hqR\), removes main's
\(D_{\rm sec}=0\), and allows deletion of any bounded menu of secant
slopes at no exponent loss.

### A04

- label-only graph support is insufficient;
- the actual marked root-pair graph contains \(n^{8-o(1)}\) genuine
  pair-pair rectangles;
- rich double stars exist;
- for fixed \(U_0,U_1\), the code
  \((p,\ R(U_0,V)-R(U_1,V))\) has constant fibre.

### A08

- generic local first-prime secants are compatible with explicit
  separated-resultant countermodels;
- arbitrarily many finite generic prime rows can be glued independently
  by prime-multiple translations when they use private roots.

Therefore any A01 cross-prime gain must use quantitative root reuse /
common-neighbor provenance or the exact signed weights.

### A09

The outer moment set has \(n^{3-o(1)}\) physical shift directions after
Jing–Wu trimming, and the mixed-resultant nonzero branch expands strongly.
These are useful shared-root inputs, but no theorem yet transfers the
first-prime denominator directly to a resultant denominator.

## ROUTES EXPLICITLY CLOSED / REJECTED

Do not restart:

1. determinant-zero analysis — eliminated;
2. anti-parallel gap as a separate obstruction — eliminated by \(h_+\);
3. fixed \((t,j,j')\) high multiplicity — classified;
4. fixed \((t,\Omega)\) high multiplicity — divisor-thin;
5. near-diagonal / small-ratio determinant pairs — paid;
6. another positive conditioning by gap/determinant/conductor — cannot
   improve the diagonal;
7. static row-kernel operator norm — sharp at \(n^{-1-o(1)}\);
8. rowwise genericity without shared-root provenance — A08 obstruction.

## DURABLE A01 FILES

Core notes:
- notes/a01-first-prime-typeii-dictionary.md
- notes/a01-cross-sign-defect-dispersion.md
- notes/a01-pair-gap-collision-budget.md
- notes/a01-determinant-norm-primitive-conductor.md
- notes/a01-light-cone-factorization.md
- notes/a01-fixed-gap-norm-resonance.md
- notes/a01-determinant-offdiagonal-cleaning.md
- notes/a01-row-normalized-translation-criterion.md
- notes/a01-cofactor-chirp-large-sieve.md
- notes/a01-positive-marker-refinement-obstruction.md
- notes/a01-joint-determinant-constant-fibre.md
- notes/a01-rich-star-prime-omega-code.md
- notes/a01-row-kernel-spectral-obstruction.md

Matching checkpoints and regressions are in checkpoints/ and experiments/.

## HIGHEST-VALUE SUCCESSOR

The remaining target is now precise:

> prove a **signed shared-root estimate** for the rich-star / rectangle
> family, using the exact integer Fourier phase before absolute values and
> the nearly injective genuine \((p,\Omega)\) or
> \((p,\Omega,D_{\rm sec})\) code.

The most promising immediate implementation is to analyze the exact phase
inside the conserved pair-score-sum blocks of the row-normalized kernel,
then couple those blocks across the \(n^{1-o(1)}\) first primes on a rich
outer star.  If this still reduces to an \(n^{-1}\) static bound, move to
the A04/A09 common-neighbor rectangle and mixed-resultant code rather than
adding another local marker.
