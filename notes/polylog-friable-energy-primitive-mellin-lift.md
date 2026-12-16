# Exact primitive Mellin gates for the same lifted quadratic source

2026-12-16 UTC. **An exact all-primitive expansion, not
a signed upper.** The true exterior/inner words and the
native raw guards are those in the [typed lift note](polylog-friable-energy-native-literal-primitive-matrix.md).
Use distinct, squarefree private marks \(A,D\) with local
primes \(p\ge5\); take all needed cofactor units (choose
exponent-one private primes). Put \(q=AD\),
\(h_0=D y-A x\), and \(z=b/h_0,\ w=c/h_0\) on the
true q-unit chart. The local raw guard is
\(z\equiv w+1\bmod p\). The true positive source has
\(b-c=h_0\) and is retained identically.

## 1. Inner gate: three primitive wild characters, not just one

For \(p\mid A\), set
\[
 K_p(z,w)=\mathbf1_{z=w+1\bmod p}\,
                  \chi(z)\overline{\chi(w+1)},
\]
where \(\chi\bmod p^3\) is primitive and z,w,w+1,z−1
are units. The \(p\mid D\) kernel interchanges the
two signed roles. Normalize the local two-variable
Mellin transform by \(\varphi(p^3)^2\), using
\(\overline{\xi(z)\psi(w)}\).
The z-coset sum vanishes unless
\(\xi/\chi\) is tame (trivial on \(1+p\)); otherwise
it gives \(p^2\) times its raw value. In a fixed
admissible raw w-class r, write \(w=r+p w_1+p^2w_2\)
with r and r+1 the fixed unit representatives.
Let \(\lambda,\nu\bmod p\) denote the top wild
coefficients of \(\chi,\psi\), so \(\lambda\ne0\).
Completion in \(w_2\) imposes
\[
                   \frac{\lambda}{r+1}+\frac{\nu}{r}=0
                             \pmod p .
\]
This requires \(\nu\ne0,\lambda+\nu\ne0\) and
gives at most one admissible r. The remaining
\(w_1\)-phase has quadratic term
\[
          \frac{\lambda}{2(r+1)^2}+\frac{\nu}{2r^2}
                  =-\frac{\lambda}{2r(r+1)^2}\ne0 .
\]
The primitive Gauss sum supplies \(\sqrt p\), the
\(w_2\)-sum p. Consequently every nonzero coefficient
has magnitude \(p^{7/2}/\varphi(p^3)^2\ll p^{-5/2}\).
Every surviving \(\xi,\psi,\omega=\xi\psi\) is
primitive modulo \(p^3\). For fixed \(\omega\) there
are at most \(p-1\) possible pairs because only the
tame quotient \(\xi/\chi\) varies. In particular no
principal or partial-conductor term needs to be
subtracted artificially.

When the product \(\omega\) is fixed, its nonzero
top slope \(\sigma=\lambda+\nu\) determines
\(r+1=\lambda/\sigma\). The tame \(\xi\)-choice
contributes its character of \(r/(r+1)\);
summing those choices projects onto the corresponding
**actual ratio** class of b/c modulo p. One may
not regard this projection as independent of
the same fixed-shift gap stock.

## 2. Exterior gate: two further factored primitive characters

At \(p\mid A\), using \(Z=x/y\), factor the true
h-read as
\[
 \omega(D y-A x)=\omega(D)\omega(y)
                    e_{p^2}(U Z+p V Z^2),
\]
with \(U\) a unit (expand the normalized logarithm
of \(1-(A/D) Z\)). At \(p\mid D\) factor out
\(\omega(-A x)\) and the polynomial is in \(Z^{-1}\).
For a Mellin character \(\eta\bmod p^2\), write the
local variable as \(z=r+p z_1\). The \(z_1\)-sum
forces \(U-\eta_{\rm top}/r=0\bmod p\), up to the
chosen Mellin sign. It is zero if \(\eta\) is tame;
otherwise it gives exactly p at a unique raw r,
times a unit phase. The normalized coefficient
has magnitude \(p/\varphi(p^2)=1/(p-1)\).
Thus the exterior Legendre/Dirichlet character sum
on \(D y-A x\) expands into two genuinely factored
short-cofactor spectra at primitive conductors
\(A^2D^3\) and \(A^3D^2\), respectively. The full
same-stock primitive expansion involves four actual
smooth spectra and weight \(q^{-7/2+o(1)}\).
Its inputs and phase alignments remain jointly
conditioned by the real raw words.

Averaging the original kernel over independent
primitive \(\chi\bmod p^3\) under its raw guard is
an exact Ramanujan projection: the coefficient
vanishes unless the local true integer discrepancy
is divisible by \(p^2\); on full \(p^3\) equality
it is 1. Thus \(q^2>2T\) (or a sufficiently large
constant times the actual discrepancy height) makes
the real protected zero the **exact average of
these genuinely primitive mixed readouts**. This
is a lawful same-source primitive supplier; it does
not provide an upper for the supplied nonprincipal
modes. Completing every remaining tame/middle phase
simply returns the original signed kernel. Plain
absolute norms of the four factor spectra still
miss the target.

Next test: a joint signed estimate on the stationary
primitive rows, exploiting actual smooth factor spectra
before they are recombined, rather than applying
independent one-factor rare-character or Parseval
bounds. The main smooth-energy problem remains OPEN.

## 3. Higher raw depth and one actually signed local contraction

For a raw gate modulo \(p^s\) and primitive
characters modulo \(p^{2s+1}\), the z sum is
\(p^{s+1}\) if \(\xi/\chi\) factors modulo \(p^s\),
and zero otherwise. Write \(w=r+p^s t\). Completing
the high digits in t gives the unique unit relation
\(\lambda/(r+1)+\nu/r=0\bmod p^s\), and the last
digit is the same nondegenerate Gauss sum. The inner
coefficient has magnitude \(p^{-2s-1/2+o(1)}\)
and the same three primitive guards. The exterior
ratio phase is \(e_{p^{2s}}(F(Z))\) with
\(F'(Z)\) unit and \(F'(Z)+ZF''(Z)\) unit.
Splitting \(Z=r+p^s t\) yields
\(rF'(r)=\eta_{\rm wild}\bmod p^s\), unique on
the unit case by Hensel, and local coefficient
\(p^{-s+o(1)}\). The paired four-factor coefficient
is \(p^{-3s-1/2+o(1)}\), but raw support grows
like \(p^{5s+1}\); a larger s is not a free
signed saving.

At s=1 the two stationary phases together have
a helpful signed structure. Let \([u]\) be the
Teichmüller lift, \(L(u)=p^{-1}\log(u/[u])\),
and write the primitive wild rates as
\(\lambda=\lambda_0+p\lambda_1,\nu=\nu_0+p\nu_1\).
Fix the admissible raw r of §1, and put
\(m=(\lambda_0+\nu_0)\bmod p\), \(m\ne0\).
For \(M=(A/p)/D\), on the exterior \(\bar\omega\)
reading put \(u=(\lambda+\nu)M\bmod p^2\) and
\(v=m M^2/2\bmod p\). If \(\tau\ne0\) is the
logarithmic slope of \(\eta\bmod p^2\), the
exterior stationary representative is
\(r_0=\tau/u\bmod p\). Its phase includes
\(e_{p^2}(u[r_0]) e_p(vr_0^2)\). Directly,
\[
 u[r_0]=[\tau]+p\tau L(u)\pmod{p^2},\qquad
 vr_0^2=\frac{\tau^2}{2m}\pmod p .
\]
For fixed low slopes \(L(u)\) is a fixed shift plus
\(\nu_1/m\bmod p\). Thus the mixed term
\(\nu_1\tau/m+\tau^2/(2m)\) is a difference of pure
squares in \(\sigma=\nu_1+\tau\) and \(\nu_1\).
The inner Gauss phase is purely in \(\nu_1\);
all tame factors left in \(\tau\) give a tame
character \(\bar\zeta(\tau)\) and a pure additive
linear modulation. Up to unitary diagonal phases
the true middle-digit \(\nu_1\)-to-\(\sigma\)
kernel is therefore convolution on \(\mathbb F_p\)
by
\[
          \mathbf1_{\tau\ne0}\bar\zeta(\tau)
                           e_{p^2}([\tau]).
\]
It is **not** a matrix of independent random phases.

The Fourier eigenvalues of this convolution have
magnitude at most \(p^{45/52+o(1)}\), uniformly in
the tame twist. Indeed for
\(\Gamma=\{[\tau]:\tau\ne0\}\)
and \(F(a)=\sum_{\gamma\in\Gamma}
\bar\zeta(\gamma)e_{p^2}(a\gamma)\), the absolute
value is constant on each unit \(\Gamma\)-orbit.
Fourth-moment Parseval and absolute evaluation of
the weighted additive energy give
\[
 |F(a)|^4\le \frac{p^2}{p-1}E^+(\Gamma)
       \ll p^{45/13}(\log p)^{14/13}.
\]
The last step is [Shkredov–Solodkova–Vyugin,
Theorem 24 (54)](https://arxiv.org/pdf/1302.3839v3).
Here the orbit argument is valid for the tame twist
as well as the untwisted sum. The normalized
convolution thus has an actual local saving
\(p^{-7/52+o(1)}\).

There is also an exact averaged frame check.
Let \(J_\zeta(k)\) be its Fourier sum. Average
\(\zeta(x/x')J_\zeta(k+L(x))
\overline{J_\zeta(k+L(x'))}\) over tame \(\zeta\)
for two true unit cofactor roots. Termwise tame
orthogonality forces \(\tau'=(x'/x)\tau\bmod p\).
If the raw x differ, the result is an untwisted
Heilbronn sum with a unit coefficient; otherwise it
is precisely \(p-1\) for \(x=x'\bmod p^2\), and
\(-1\) if only the raw classes match. This distinguishes
the real lifted cofactor collision without treating
the shifts as independent.

In the joint tensor, free tame completion on the
crossed side selects actual raw opposite cofactor
contexts. Within these, the wild frame key and raw
class together determine the true cofactor mod \(p^2\);
a genuine smooth progression cap applies to its
occupancy. This retains a signed local contraction
and some true frame savings. Remaining frozen
stationary/tame contexts still cost polynomially;
neither \(p^{-7/52}\) nor the frame reduction may be
subtracted directly from the old \(1/32\) literal
mixed deficit. This is a sharper exact receiver, not
the missing global signed upper.
