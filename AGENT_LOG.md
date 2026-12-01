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


## 2026-12-02 continuation — same-prime signed interface and dual-hyperbola target

### Same-level / same-first-prime reservoir

Absorbing the stronger A02 per-prime transfer, a fixed-ratio
\(n^{-3+\delta}\) counterexample forces
\[
\sum_{p,t}m_{p,t}^2=n^{5+\delta/2-o(1)}.
\]
After fifth-scale deletions one retains the same exponent with:

- eight distinct physical roots;
- the same exact nonzero level \(t\);
- the same actual first prime \(p\mid t\);
- \(p\nmid\Delta_{\rm sw}a b(a-b)\xi\zeta W_\square\);
- nonzero switching offset;
- strongly separated, noncommensurate A01 determinants \(\Omega_0,\Omega_1\).

The A02 switching identity is therefore available on a genuinely
super-fifth colored collision pool.

### Exact shared-weight factorization

With
\[
B_U(\alpha)=u_xu_w e(\alpha(P(x)+P(w))),
\qquad
E_{U,V}=B_U\overline{B_V},
\]
two same-level diagonal edges satisfy
\[
E_{U_0,V_0}\overline{E_{U_1,V_1}}
=
(B_{U_0}\overline{B_{U_1}})
(B_{V_1}\overline{B_{V_0}}).
\]
The factors have exact frequencies
\(-\Delta_{\rm sw}\) and \(+\Delta_{\rm sw}\).
Thus the true complex weights already refactor before absolute values.
A02 also gives \(p\nmid\Delta_{\rm sw}\), so the signed variable after one
\(L^2\) expansion is a unit modulo the actual first prime.

### Centered-residue audit

A03's exact nonzero centered fibre is now
\[
N_{\rm same}(W)\ll M^\eta n^3.
\]
A direct unweighted residue-energy argument still misses by about two
powers of \(n\); bounded first-range prime divisors of \(W-W'\) do not
repair this because of the A08 private-row gluing obstruction.

The genuine conditional normalization gives the stronger weighted atom:
for every good prime and every nonzero exact \(W\),
\[
\mu_p(W)\ll M^\eta n^{-2}.
\]
This uses the A03 two-potential code
\[
(A(r),B(r)),\qquad W_\square=-\Delta A\,\Delta B,
\]
together with \(\lambda_r\le n^{-2}\).

### Constant modular three-code

For
\[
C=P(x)+P(w)=P(y)+P(z),\qquad
A=\phi(x)+\phi(w),\qquad
B=\phi(y)+\phi(z)
\quad(\bmod p),
\]
the code \((C,A,B)\) has absolute fibre at most \(36\).
Hence the row-normalized pushforward satisfies
\[
\|f_p\|_2^2\le36p/n^4=n^{-2+o(1)}
\]
at fixed ratio.

For two records,
\[
\Delta_{\rm sw}=\Delta C,\qquad
W_\square=-\Delta A\,\Delta B,
\]
and the retained sector has all three differences nonzero.

### Dual-hyperbola harmonic obstruction

The Fourier transform of the physical hyperbola \(uv=w\ne0\) is
\[
K_w(r,s)=\sum_{u\ne0}e_p(-ru-sw/u).
\]
For nonzero dual frequencies,
\[
\sum_{w\ne0}
K_w(r,s)\overline{K_w(r',s')}
=
p^2 1_{rs=r's'}-(p+1).
\]
Therefore the only large nonzero-frequency Gram correlations occur on
dual hyperbolas
\[
rs=\kappa.
\]

The actual three-code transform is row-factorized:
\[
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_g
\frac{L_g(\gamma,r,s)L_{-g}(\gamma,r,s)}{N_g}.
\]

### Current highest-value successor

Do **not** restart local fibre, static spectral, or extra positive
conditioning arguments.

The active target is now:

> bound the concentration of the row-factorized first-prime Fourier
> transform on the dual hyperbolas \(rs=\kappa\), using Mellin characters
> and the already-proved cofactor-chirp orthogonality before absolute
> values.

This is the precise signed modular obstruction left after the A01/A02/A03
integration.


## 2026-12-02 continuation 2 — fixed-switch operators and exact edge coupling

### Fixed-translation character operator: solved

For physical pair vertices
\[
T(U)=P(x)+P(w),\qquad
A(U)=3a(x^2+w^2)+2b(x+w),
\]
the modular code \(U\mapsto(T,A)\bmod p\) has fibre at most \(6\).

For every nonprincipal multiplicative character \(\chi\bmod p\) and every exact integer switching frequency \(\tau\),
\[
K_{\tau,\chi}(U,V)
=
1_{T(V)-T(U)=\tau}\chi(A(V)-A(U))
\]
satisfies
\[
\boxed{\|K_{\tau,\chi}\|_{\rm op}\le6\sqrt p.}
\]
The finite-field model is a Cayley operator whose nonzero additive Fourier eigenvalues are Gauss sums of size \(\sqrt p\). Exact integer translation is an orthogonal direct sum of rectangular compressions of the modular operator.

This closes the fixed-translation operator target explicitly isolated by A03.

### Coupled outer/inner character kernel at fixed switch: solved

For a marked edge \(e=(U,V)\), the true modular three-code
\[
e\mapsto(C,A,B)
\]
has fibre at most \(36\).  For fixed exact \(\tau\),
\[
H_{\tau,\chi}(e_0,e_1)
=
1_{\Delta C=\tau}
\chi(\Delta A)\chi(\Delta B)
\]
has
\[
\boxed{\|H_{\tau,\chi}\|_{\rm op}\le36p.}
\]
The model on \(\mathbf F_p^3\) has norm exactly \(p\): the \(C\)-translation gives a unit phase and the \(A,B\) coordinates give two Gauss sums.

With the genuine first-prime atoms,
\[
|C_{p,t,\tau}(\chi)|
\le
36p\sum_{e\in E_{p,t}}\lambda_e^2
\le
36(p/n^2)W_p(t).
\]

Thus the nonseparable outer/inner edge coupling is not a fixed-\(\tau\) obstruction.

### Exact switching-frequency positive measure is near-diagonal

Let
\[
\nu_{p,t}(C)
=
\sum_{e:C_{\mathbf Z}(e)=C}\lambda_e.
\]
The positive-domain cubic two-sum theorem gives
\[
\|\nu_{p,t}\|_\infty\ll M^\eta n^{-2},
\qquad
\|\nu_{p,t}\|_1=W_p(t).
\]
For
\[
\rho_{p,t}(\tau)
=
\sum_C\nu(C)\nu(C+\tau),
\]
\[
\boxed{
\|\rho_{p,t}\|_\infty
\ll
M^\eta n^{-2}W_p(t),
}
\]
and
\[
\boxed{
\sum_\tau\rho_{p,t}(\tau)^2
\ll
M^\eta n^{-2}W_p(t)^3.
}
\]
Equivalently,
\[
\int_0^1|\widehat\nu_{p,t}(\theta)|^4\,d\theta
\ll
M^\eta n^{-2}W_p(t)^3.
\]

Therefore no individual exact switching frequency can carry the residual.

### The conditional edge matrix is a partial-permutation sum

Inside one score row \(g\),
\[
\boxed{
\Lambda_{g,t}
=
(n^2N_g)^{-1}P_{g,t},
}
\]
where \(P_{g,t}\) is a partial permutation matrix. Hence
\[
\|\Lambda_{g,t}\|_{\rm op}=(n^2N_g)^{-1},
\]
\[
\|\Lambda_{g,t}\|_{\rm HS}^2=C_g(t)/(n^4N_g^2),
\]
\[
\|\Lambda_{g,t}\|_{S_1}=C_g(t)/(n^2N_g).
\]

For the full same-\((p,t)\) matrix, a fixed outer pair has only \(M^{o(1)}\) possible inner partners because
\[
P(y)+P(z)=P(x)+P(w)-t
\]
has only \(M^{o(1)}\) positive pair solutions. The same holds columnwise. Therefore
\[
\boxed{
\|\Lambda_{p,t}\|_{\rm op}
\ll
M^\eta n^{-2},
}
\]
together with
\[
\|\Lambda\|_{\rm HS}^2\le n^{-2}W_p(t),
\qquad
\|\Lambda\|_{S_1}\le W_p(t).
\]

### Updated live blocker

The following are now all solved:

1. local first-prime degeneracies;
2. determinant-zero sectors;
3. fixed \((t,j,j')\) and fixed \((t,\Omega)\) multiplicity;
4. single-row dual-hyperbola concentration;
5. fixed-translation character cancellation on either physical pair side;
6. simultaneous outer/inner character coupling at one exact switching frequency;
7. positive concentration of the exact switching-frequency coordinate;
8. operator size of the true conditional edge matrix.

The remaining obstruction is only:

\[
\boxed{
C_{p,t}(\chi)=\sum_{\tau\ne0}C_{p,t,\tau}(\chi)
}
\]

may exhibit coherent phase alignment over many individually light exact switching frequencies.

The next highest-value route is to couple the \(\tau\)-sum to A02's modular recovery
\[
\tau
\equiv
\bigl(18\Delta_\square R-3abK-W_\square\bigr)
\bigl(6(a-b)\bigr)^{-1}
\pmod p
\]
and A09/A03's near-maximal exact \((\sigma,W_\square)\) dispersion.  The goal is a vector-valued / signed inequality across \(\tau\); another local fibre or positive marker theorem cannot help.

### New durable files

- notes/a01-fixed-translation-character-operator.md
- checkpoints/a01-fixed-translation-character-operator.md
- experiments/a01_character_operator_checks.py
- notes/a01-coupled-fixed-switch-character-operator.md
- checkpoints/a01-coupled-fixed-switch-character-operator.md
- notes/a01-switching-frequency-positive-dispersion.md
- checkpoints/a01-switching-frequency-positive-dispersion.md
- notes/a01-conditional-edge-partial-permutation.md
- checkpoints/a01-conditional-edge-partial-permutation.md


## 2026-12-02 continuation 3 — local modular barrier exhausted; cross-prime rich-fan code

### All-switch spectral obstruction

The complete nonzero-switch character kernel on the modular three-code has an exact large mode.

For
\[
k(c,u,v)=1_{c\ne0}\chi(u)\chi(v)
\]
on \(\mathbf F_p^3\), the additive Fourier eigenvalue is
\[
S(\gamma)G_\chi(r)G_\chi(s),
\]
with
\[
S(0)=p-1,\qquad S(\gamma\ne0)=-1.
\]
Hence
\[
\boxed{\|\mathcal H_{\rm all,\chi}\|_{\rm op}=p(p-1),}
\]
attained on the genuine \(C\)-constant mode \(\gamma=0\).

Therefore the fixed-switch \(36p\) theorem and the exact-switch positive \(L^4\) theorem cannot be aggregated abstractly.  The missing \(n^{-1}\) is exactly the collapse of many exact pair-score sums into one residue modulo the first prime.

### Affine switching center: exact fibres are fifth-scale, modular collapse remains

A02's switching identity gives
\[
W_\square=Z-6L\Delta_{\rm sw},
\qquad
L=a-b,
\qquad
Z=18\Delta_\square R-3abK,
\]
so
\[
\chi(W_\square)
=
\chi(-6L)\chi(\Delta_{\rm sw}-\Theta),
\qquad
\Theta=Z/(6L).
\]

For two same-level pure-cubic records, write
\[
\Sigma=x+y+z+w,\quad
C=x^3+w^3,\quad
A=3(x^2+w^2),\quad
B=3(y^2+z^2).
\]
Then
\[
L=\Delta\Sigma,
\qquad
\Theta=\Delta C-\frac{\Delta A\,\Delta B}{6L}.
\]

Fixing the first record, exact nonzero \(L\), and exact attained \(\Theta\) gives one nonzero degree-\(\le6\) curve in the partner \((h,q)\)-plane.  Its \(q^2\)-coefficient is
\[
36(h^2-S^2),
\]
so the curve is never identically zero.  The adaptive bounded-degree curve theorem yields
\[
\boxed{\#\text{ partners}\ll M^\eta n.}
\]
Thus one exact \((L,\Theta)\) carries at most \(M^\eta n^5\) same-level record pairs.

However reduction modulo \(p\) can reassemble many exact centers, and the pairwise center-surface intersection still has \(O(M^\eta n)\) physical targets.  This reproduces the existing \(n^{-1}\) positive-energy barrier.

Conclusion: further **positive** local marker/fibre refinements cannot close A01.

### Rich triple fan prime code

A04 supplies \(n^{6-o(1)}\) rich ordered outer triples
\[
(U_0,U_1,U_2)
\]
with \(n^{2-o(1)}\) common inner neighbors.

After removing the negligible outer triples with equal exact pair score, fix a rich triple with
\[
T(U_i)-T(U_j)\ne0.
\]

Assign one real first prime \(p_i(V)\) to every edge \((U_i,V)\).

If \(p_i(V)=p_j(V)\), that prime divides the fixed nonzero outer score difference
\[
T(U_i)-T(U_j).
\]
Only \(O(1)\) first-range primes can do this, and one such prime supports at most \(n^{1+o(1)}\) inner pair vertices.  Therefore only \(n^{1+o(1)}\) common neighbors have any repeated prime color.

For three pairwise distinct fixed first primes,
\[
T(V)\equiv T(U_i)\pmod{p_i}\qquad(i=0,1,2)
\]
determines \(T(V)\) modulo
\[
p_0p_1p_2=M^{3-o(1)}.
\]
Since the exact cubic pair score has height \(O(M^3)\), only \(M^{o(1)}\) exact values remain, and each has \(M^{o(1)}\) positive pair lifts.

Hence
\[
\boxed{
V\mapsto(p_0(V),p_1(V),p_2(V))
}
\]
has subpower fibre on almost all of every rich triple fan, with support
\[
\boxed{n^{2-o(1)}}.
\]

This is the first genuinely cross-prime bounded-height rigidity theorem in A01 and is not covered by A08's finite CRT gluing obstruction.

### Triple-prime product transferred to achieved resultants

For a rich outer triple put
\[
D_1=R(U_0,V)-R(U_1,V),
\qquad
D_2=R(U_0,V)-R(U_2,V).
\]
Apply A04's second eliminant with each outer row as anchor.  On the generic branch,
\[
p_0\mid K_0(D_1,D_2),
\]
\[
p_1\mid K_1(-D_1,D_2-D_1),
\]
\[
p_2\mid K_2(-D_2,D_1-D_2).
\]
Thus one fixed nonzero bounded-degree polynomial satisfies
\[
\boxed{
p_0p_1p_2
\mid
\mathcal G_{\mathbf U}(D_1,D_2)\ne0.
}
\]

For fixed exact \((D_1,D_2)\), this polynomial value has only \(M^{o(1)}\) possible first-range prime triples; each prime triple has \(M^{o(1)}\) physical lifts.  Therefore the exact two-resultant pair has subpower fibre on the generic branch, and every generic rich fan realizes \(n^{2-o(1)}\) such pairs.

### The A04 outer degeneracy can be classified and paid directly

A direct symmetric-coordinate calculation makes the previous genericity alternative explicit.

For outer pair
\[
U_i=(u_i,v_i),
\quad
s_i=u_i+v_i,
\quad
p_i=u_iv_i,
\quad
Q_i=u_i^2+v_i^2,
\]
and inner pair
\[
V=(y,z),
\quad S=y+z,\quad R=yz,
\]
one has
\[
R_i(V)
=
R^2-s_iRS+p_iS^2+Q_iR-s_ip_iS+p_i^2.
\]
Therefore
\[
D_{0i}=A_i(S)R+B_i(S),
\qquad
A_i(S)=(Q_0-Q_i)-S(s_0-s_i),
\]
with \(B_i\) quadratic.

For fixed exact \((D_{01},D_{02})\), a positive-dimensional fibre can occur only if either

\[
(s_i,p_i)\text{ are collinear}
\]
or
\[
(s_i,Q_i)\text{ are collinear}.
\]

Outside these two cases the elimination polynomial in \(S\) has degree at most \(3\), \(R\) is unique, and
\[
\boxed{
\#\{V:(D_{01},D_{02})=(d_1,d_2)\}\le6.
}
\]

The two exceptional outer geometries are elementary physical banks:

- \((s,p)\)-lines are rectangular hyperbolas
  \[
  (\alpha u-\beta)(\alpha v-\beta)=N;
  \]
- \((s,Q)\)-lines are binary norm/circle banks.

Nonzero banks contain only \(M^{o(1)}\) integer pair vertices.  The zero hyperbola is a shared-root star; all its outer triples total \(O(n^4)\).

Hence the total number of degenerate ordered outer triples is
\[
\boxed{n^{4+o(1)}},
\]
negligible against the forced \(n^{6-o(1)}\) rich-triple reservoir.

Consequently almost every rich fan has the absolute six-to-one map
\[
V\mapsto(D_{01},D_{02}),
\]
and therefore maximal
\[
n^{2-o(1)}
\]
two-resultant support without any extra incidence theorem.

### Updated live blocker

The one-prime local positive route is exhausted.

The strongest surviving generic object is now a rich triple fan on which the same \(n^{2-o(1)}\) physical inner pairs carry simultaneously:

1. an almost-injective ordered triple of genuine first primes;
2. an absolute-six-to-one exact pair of resultant differences;
3. the divisibility
   \[
   p_0p_1p_2\mid\mathcal G_{\mathbf U}(D_{01},D_{02}).
   \]

The next useful theorem must exploit **signed shared-root compatibility across the three distinct primes** or a sparse-moduli estimate on this near-bijection.  Returning to a single-prime row count, a local exact marker, or another positive fibre theorem cannot supply the missing power.

### New durable files

- notes/a01-all-switch-spectral-obstruction-affine-center.md
- checkpoints/a01-all-switch-spectral-obstruction.md
- notes/a01-affine-center-exact-fibre-and-modular-barrier.md
- checkpoints/a01-affine-center-modular-barrier.md
- notes/a01-rich-triple-prime-code.md
- checkpoints/a01-rich-triple-prime-code.md
- notes/a01-triple-prime-two-resultant-transfer.md
- checkpoints/a01-triple-prime-two-resultant-transfer.md
- notes/a01-two-resultant-fibre-classification.md
- checkpoints/a01-two-resultant-fibre-classification.md
- experiments/a01_two_resultant_fibre_checks.py


## 2026-12-02 continuation 4 — signed transfer closed; normalized endpoint isolated

### Rich-fan signed large sieves

On a generic rich outer triple fan, for arbitrary complex shared-root coefficients \(b_V\):

- one genuine first-prime color class has size at most \(n^{1+o(1)}\), hence
  \[
  \sum_p\left|\sum_{V:p_i(V)=p}b_V\right|^2
  \le n^{1+o(1)}\sum_V|b_V|^2;
  \]
  this gains exactly the one full factor \(n\) missing from the local modular estimates;

- the ordered prime-triple code has \(M^{o(1)}\) fibre, so its analogous squared-sum inequality loses only \(M^{o(1)}\);

- the exact two-resultant code has absolute fibre at most \(6\), so its squared-sum inequality loses only \(6\).

Durable:
- notes/a01-rich-fan-signed-code-large-sieve.md
- checkpoints/a01-rich-fan-signed-code-large-sieve.md

### Positive heavy mass already transfers to weighted rich fans

Aggregate the genuine heavy conditional atoms over first primes:
\[
w_e=\sum_p\lambda_{p,e}.
\]
At fixed ratio,
\[
\sum_e w_e=n^{2-o(1)},
\qquad
w_e\le n^{-2+o(1)}.
\]
After rescaling \(a_e=n^2w_e\),
\[
\sum_ea_e=n^{4-o(1)},\qquad a_e\le n^{o(1)}.
\]

The weighted triple-codegree identity
\[
\sum_{U_0,U_1,U_2}\sum_V
a_{U_0V}a_{U_1V}a_{U_2V}
=
\sum_V\left(\sum_Ua_{UV}\right)^3
\]
forces \(n^{6-o(1)}\) weighted rich outer triples with \(n^{2-o(1)}\) common weighted mass.

Almost all this mass uses three distinct real first primes and still occupies \(n^{2-o(1)}\) prime triples and two-resultant pairs.

Durable:
- notes/a01-weighted-rich-fan-transfer.md
- checkpoints/a01-weighted-rich-fan-transfer.md

### Normalized weighted colored-energy target

Let
\[
W_p(t)
=
\sum_{e:t(e)=t}\lambda_{p,e}
\]
be the real positive conditional mass in exact cell \((p,t)\).

A02's per-prime heavy deletion plus the heavy-cell count gives
\[
\sum_{p,t}W_p(t)^2
\gg
\frac{\lambda^{20}n^{1+\delta/2}}
     {D^2(\log n)^2}.
\]
At fixed ratio,
\[
\boxed{
\sum_{p,t}W_p(t)^2
\ge n^{1+\delta/2-o(1)}.
}
\]

Thus the clean closure target is
\[
\boxed{
\sum_{p,t}W_p(t)^2
\ll n^{1+o(1)}.
}
\]

The sharp linear active-row theorem \(R_p(t)\ll n^{1+o(1)}\) would give exactly this upper bound; A08 proves the linear scale is sharp, but not false at critical height.

Durable:
- notes/a01-weighted-colored-energy-target.md
- checkpoints/a01-weighted-colored-energy-target.md

### Signed heavy part is positive on almost every counterexample-band point

This closes the previous positive-mass-only weakness.

Write the real first conditioned walk as
\[
Q_p=H_p+L_p
\]
with heavy and light exact levels.

If too many first primes fail
\[
H_p(\alpha)\ge c\lambda^4,
\]
then on those primes
\[
L_p(\alpha)\gg\lambda^4.
\]
A second conditioning at
\[
q\asymp\lambda^8n^2/L
\]
gives a positive average of second walks.  Parseval over their genuine \(pq\)-divisible nonzero frequencies yields
\[
|\mathcal S|
\ll
D\,L\,\lambda^{-28}(\log n)^2/n^4.
\]
With \(L=\lambda^4n^{1+\delta/2}\),
\[
|\mathcal S|
\ll
D\lambda^{-24}(\log n)^2n^{-3+\delta/2}.
\]
At fixed ratio this is \(o(|E_\lambda|)\).

Hence for almost every \(\alpha\) in the counterexample band, a positive proportion of real first primes satisfy
\[
H_p(\alpha)\ge c\lambda^4.
\]

For each such prime retain only heavy records with
\[
\Re(B_U(\alpha)\overline{B_V(\alpha)})\ge c_\lambda>0.
\]
Their positive mass is still \(\gg\lambda^4\).

Aggregating these selected edges over primes again gives
\[
\sum_ea_\alpha(e)=n^{4-o(1)},\qquad
a_\alpha(e)\le n^{o(1)}.
\]
Weighted triple-codegree extraction therefore produces \(n^{6-o(1)}\) rich outer triples, each with \(n^{2-o(1)}\) **phase-aligned** common-neighbor mass.  Almost all fan mass uses three distinct first primes, and the prime-triple / two-resultant near-injective codes survive.

Thus the actual complex Fourier coefficient has now been transferred into the rich shared-root geometry; no prime-dependent phase rotation is used.

Durable:
- notes/a01-phase-aligned-heavy-fan-transfer.md
- checkpoints/a01-phase-aligned-heavy-fan-transfer.md

### Row-normalized conditioning is an orthogonal projection

For the physical chord set and score-residue rows \(\mathcal R_g\), define
\[
(\Pi_pf)(c)
=
N_{g(c)}^{-1}\sum_{c'\in\mathcal R_{g(c)}}f(c').
\]
Then
\[
\Pi_p^\ast=\Pi_p,\qquad \Pi_p^2=\Pi_p.
\]

The exact positive carry generator is
\[
R_p(\theta)
=
n^{-2}\langle z_\theta,\Pi_pz_\theta\rangle
=
n^{-2}\|\Pi_pz_\theta\|_2^2,
\]
and its nonzero Fourier coefficient is exactly
\[
W_p(t)=n^{-2}\sum_g C_g(t)/N_g.
\]

This yields two automatic pruning results.

1. The sum of all **single-row self-energies** is only
   \[
   n^{-2+o(1)}.
   \]

2. For every threshold \(H\),
   \[
   \sum_t
   \left|
   n^{-2}\sum_{N_g\ge H}C_g(t)/N_g
   \right|^2
   \ll D/H.
   \]
   Taking \(H=n^{1-o(1)}\), every near-linear / AP-like large score row is already paid at
   \[
   n^{-1+o(1)}.
   \]

Therefore the exact row residual is only
\[
\boxed{
\sum_{g\ne h}
\sum_{t\ne0}
\frac{C_g(t)C_h(t)}
     {n^4N_gN_h}
}
\]
with
\[
2\le N_g<n^{1-o(1)}.
\]

A generic abstract row partition cannot control this covariance; the remaining theorem must use that all frequencies are the same physical cubic difference set.

Durable:
- notes/a01-row-projection-and-large-row-pruning.md
- checkpoints/a01-row-projection-and-large-row-pruning.md

### Latest external/parallel boundary

- A08 now has broad-defect, gap-injective, active-row-linear exact models, but their height is \(M\sim n^{10}\), not the critical \(M\sim n^2\).  Thus broad defects and local genericity alone cannot prove RC; critical height remains essential.
- A09 confirms support-only / multiple-character refinements do not remove the final zero mode.
- A02's hybrid exact-switch theorem has the correct \(n^{-2}\) physical energy after integrating the auxiliary ordinary frequency; the only loss is the evaluation at the zero auxiliary frequency.
- A02's scaled-potential Gram classification leaves only three algebraic scaling directions, but these do not automatically solve the four-row zero mode.
- A07 shows a genuinely bad fixed level has an almost-quadratic, fully nondegenerate pair-code reservoir and many endpoint-disjoint colored cycles; generic fixed-level linearity is still open.

### Current live target

There are now two equivalent closure formulations at the exact missing scale:

1. prove the normalized weighted upper
   \[
   \sum_{p,t}W_p(t)^2\ll n^{1+o(1)};
   \]
2. prove the medium/small-row cross-carry covariance bound at \(n^{-1+o(1)}\).

The signed transfer and all local positive/fibre issues are closed.  The remaining difficulty is genuinely the cross-row cubic carry / zero-mode problem at critical height.


## 2026-12-02 continuation 5 — global-energy self-bootstrap and endpoint chirp normal form

### Global eighth self-bootstrap

For one dyadic score-row scale \(R\),
\[
W_{p,R}(t)\le \frac{B_{p,R}(t)}{n^2R},
\]
and the unweighted count \(B_{p,R}(t)\) is a subcount of the original
four-root multiplicity \(B(t)\).

A nonzero carry has only \(O(1)\) first-range prime divisors. Therefore
\[
\boxed{
\sum_{p,t}W_{p,R}(t)^2
\ll
\frac{E_8(P,A)}{n^4R^2}.
}
\]

If the maximal dyadic Fourier band realizes
\[
E_8(P,A)=n^{5+\delta+o(1)},
\]
while the one-prime inverse forces
\[
\sum_{p,t}W_p(t)^2\ge n^{1+\delta/2-o(1)},
\]
then one live dyadic scale satisfies
\[
\boxed{
R\le n^{\delta/4+o(1)}.
}
\]

This sharpens the previous \(R\le n^{1-\delta/2+o(1)}\) localization.

### One actual bad cell has superlinearly many tiny rows

On that same dyadic scale,
\[
\sum_{p,t}W_{p,R}(t)\le n^{2+o(1)}.
\]
Hence one genuine cell \((p,t)\) has
\[
W_{p,R}(t)\ge n^{-1+\delta/2-o(1)}.
\]
Since \(C_g(t)\le D N_g\),
\[
\boxed{
|G_{p,t,R}|
\ge n^{1+\delta/2-o(1)}
=
p^{1/2+\delta/4-o(1)},
}
\]
while every active row has
\[
\boxed{
N_g\le n^{\delta/4+o(1)}
=
p^{\delta/8+o(1)}.
}
\]

Thus the square-root active-row barrier is attained inside a family of
**tiny** rows, not merely arbitrary row populations.

### Latest main turns the whole active potential cloud into a near-Sidon set

Main's mutual-row translation-rigidity theorem gives, for every two nonzero
score rows,
\[
\sum_d r_{g,h}(d)^2\ll N_gN_h.
\]
Therefore for the row-labelled union of all active tiny rows,
\[
\boxed{
E_+(Z_G)
\ll
\left(\sum_{g\in G}N_g\right)^2.
}
\]

So pairwise or collective additive concentration in derivative-potential
space is no longer a possible source of the final covariance.

### Endpoint cubic transitions are quadratic chirps with bounded frame norm

For
\[
\phi(u)=3au^2+2bu,\qquad
\xi=\phi(u+h)-\phi(u),
\]
one has the exact identity
\[
\boxed{
12ah[P(u+h)-P(u)]
=
\xi^2+(12ac-4b^2)h^2+3a^2h^4.
}
\]
For fixed \(h\ne0\), \(u\leftrightarrow\xi\) is affine bijective mod \(p\).
Hence the complete endpoint transition is the quadratic chirp
\[
\tau_h(\xi)
=
\frac{\xi^2}{12ah}
+\frac{(12ac-4b^2)h}{12a}
+\frac{ah^3}{4}.
\]

For every nonzero additive frequency \(s\), the normalized chirps over
\(h\in\mathbf F_p^\times\) have Gram matrix equal, up to diagonal unitary
conjugation, to
\[
I+p^{-1/2}\times(\text{Paley character matrix}).
\]
Thus
\[
\boxed{
\sum_\xi
\left|
\sum_{h\ne0}a_h e_p(s\tau_h(\xi))
\right|^2
\le
2p\sum_h|a_h|^2.
}
\]

This is an orthogonality-scale complete-field large sieve for the **full
cubic endpoint transition**.

Over the integers, fixed nonzero
\[
\xi=\phi(u')-\phi(u)
\]
has only \(M^{o(1)}\) physical endpoint-pair lifts by difference-of-squares
factorization.

### Precise remaining nonseparability

The actual physical transition coefficient in \((h,\xi)\) coordinates is
\[
u_x\overline{u_{x+h}},
\]
so it depends on both \(h\) and \(\xi\).  Therefore the bounded chirp frame
cannot be applied after arbitrary absolute-value majorization.

Shared-weight switching does factor a four-root collision into true outer
and inner switching chords, but each switching chord still contains this
rank-one endpoint autocorrelation matrix.

So the current highest-value target is:

> prove a bilinear version of the quadratic-chirp frame for the physical
> rank-one coefficient matrix \(u_x\overline{u_{x+h}}\), on the tiny-row bad
> cell / phase-aligned shared-root reservoir; or prove a sharp obstruction
> showing that even this structured coefficient class can saturate the
> complete chirp frame.

Do not return to local fibres, pairwise row incidence, static spectral
bounds, or positive marker refinements; those are now exhausted.

### New durable files

- notes/a01-global-eighth-row-self-bootstrap.md
- checkpoints/a01-global-eighth-row-self-bootstrap.md
- experiments/a01_row_self_bootstrap_exponents.py
- notes/a01-bad-cell-tiny-mutual-sidon-rows.md
- checkpoints/a01-bad-cell-tiny-mutual-sidon-rows.md
- notes/a01-endpoint-transition-quadratic-chirp-frame.md
- checkpoints/a01-endpoint-transition-quadratic-chirp-frame.md
- experiments/a01_endpoint_transition_chirp_checks.py


## 2026-12-02 continuation 6 — rank-one chirp obstruction and exact surviving interface

### Uniform physical rank-one chirp bound is false

For
\[
\mathcal F_s(\xi)
=
\sum_{\phi(x')-\phi(x)=\xi}
u_{x'}\overline{u_x}
e_p(s(P(x')-P(x))),
\]
Fourier transform in \(\xi\) gives
\[
\sum_\xi|\mathcal F_s(\xi)|^2
=
\frac1p\sum_r
\left|\sum_xu_xe_p(sP(x)-r\phi(x))\right|^4.
\]

Choose the genuine physical root weights
\[
u_x=e_p(-sP(x)).
\]
Then the cubic phase cancels identically and
\[
\mathcal F_s(\xi)=r_{\phi(A)-\phi(A)}(\xi).
\]

Since
\[
3a\phi(x)+b^2=(3ax+b)^2,
\]
take \(A\) from one square root of each quadratic residue lying in a cyclic
interval of length \(2\sqrt p\).  Averaging over interval shifts gives one
interval with \(\asymp\sqrt p\) residues, and its sumset has the same
linear scale.  Hence at
\[
n\asymp\sqrt p,\qquad M=p\asymp n^2,
\]
\[
E_+(\phi(A))\gg n^3.
\]
Therefore
\[
\boxed{
\sum_\xi|\mathcal F_s(\xi)|^2\gg n^3.
}
\]

So the hoped-for \(n^{2+o(1)}\) bilinear endpoint-chirp theorem is false even
for genuine rank-one root coefficients at critical height.

The complete Paley/Gauss chirp frame remains correct; the failure is exactly
the two-variable physical coefficient dependence.

### Strongest surviving replacement

Any closing theorem must retain the first-prime score row and exact carry.
The current bad-cell package is:

- \(p\asymp n^2\), \(p\mid t\);
- \(>n^{1+\delta/2-o(1)}\) active score rows;
- every live row has
  \[
  N_g\le n^{\delta/4+o(1)};
  \]
- the union of derivative-potential row sets is mutual-Sidon;
- the coefficient has the canonical reciprocal \(1/N_g\) normalization.

The generic rank-one chirp countermodel does not satisfy this whole package.

### p-adic lift coordinate is the hard variable

For one exact chord score
\[
\omega(c)=P(x)-P(y),
\qquad
G=\omega(c)\bmod p,
\]
write
\[
\omega(c)=G+p\,k(c).
\]
Inside one row,
\[
C_G(t)>0,\quad t=pK
\]
is exactly the condition
\[
k(c)-k(c')=K.
\]

Thus the final row covariance is an exact **quotient-lift difference**
problem.  Reducing modulo \(p\) kills the hard variable completely.

This matches A09's zero-mode audit: useful external input must retain
\((G,p,k)\), the common physical coefficient vector, and \(1/N_G\).

### Support-only active-row theorem is circular at the endpoint

Let \(\mathcal D\) be the set of distinct nonzero exact cubic chord values.
For fixed \(t\),
\[
R_p(t)
\le
|\mathcal D\cap(\mathcal D+t)|
=
r_{\mathcal D-\mathcal D}(t).
\]
One nonzero \(t\) has only \(O(1)\) first-range prime divisors, hence
\[
\sum_{p,t}R_p(t)^2
\ll
E_+(\mathcal D).
\]

But the repository's direct-energy bridge already identifies
\[
E_+(\mathcal D)\ll n^{5+o(1)}
\]
with the original scalar eighth target up to subpower/zero-slot factors.
Therefore a support-only theorem
\[
\sum_{p,t}R_p(t)^2\ll n^{5+o(1)}
\]
does not constitute an easier closing route; it is essentially the main
value-set energy theorem itself.

### Updated NEXT

Do **not** pursue:

- arbitrary-\(A\) rank-one chirp bounds;
- abstract family BSG / mutual-Sidon alone;
- support-only \(R_p(t)\) energy without lift/weight information;
- pure finite-field trace families.

The remaining high-value object is the hybrid lifted row family
\[
\omega(c)=G+pk(c),
\]
with tiny \(N_G\), reciprocal \(1/N_G\), and common root coefficients.

Two viable attacks:

1. arithmetic: a \(p\)-adic / congruence determinant theorem for the
   quotient-lift family \(k(c)\), uniform over many physical rows;
2. signed: adapt the row-coupled chirp/Bessel proof while retaining the exact
   lift Fourier variable before the \(\beta=0\) evaluation.

### New durable files

- notes/a01-rank-one-chirp-obstruction.md
- checkpoints/a01-rank-one-chirp-obstruction.md
- experiments/a01_rank_one_chirp_obstruction.py
