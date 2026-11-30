# Low-height pivot coordinates and superlogarithmic rank on real receivers

**Proved arithmetic counting lemma and conditional consequences for the genuine
rich-colour inverse.** The new conclusions give neither the unrestricted
eighth moment nor one common superlogarithmic basis on polynomially many
receivers. All ranks below are over \(\mathbb F_2\).

## 1. A short-vector bound for any rational squareclass space

Write the canonical representative of a nonzero rational squareclass as a
signed squarefree integer; its height here means its absolute value. For an
arbitrary rank-\(r\) subspace \(V\subset \mathbb Q^\times/\mathbb Q^{\times2}\)
and a fixed constant \(C>0\), the number of its classes of height at most
\(M^C\) satisfies
\[
 B_C(r)\le\sum_{j=0}^{\min(r,D)}{r\choose j},
 \qquad D=(C+o(1))\frac{\log M}{\log\log M}.
\]
Indeed a basis has a finite union of sign/prime coordinates; Gaussian
elimination selects \(r\) columns on which coordinate restriction is injective
on all of \(V\). No height bound on the basis is needed. A representative with
\(t\) prime factors has height \(\ge(t+1)!\); the sign is at most one more
nonzero coordinate. Hence the image lies in the asserted Hamming ball.
For \(r<2D\) use \(2^r\); otherwise use \((er/D)^D\), rounding \(D\) upwards.
In particular \(B_C(r)=M^{o(1)}\) for \(r\le (\log M)^{1+o(1)}\), and for
fixed \(\zeta>0\),
\[
 r\le (\log M)^{1+\zeta+o(1)}
   \ \Longrightarrow\ B_C(r)\le M^{C\zeta+o(1)}.
\]
Conversely \(\ge M^{\nu-o(1)}\) distinct realized classes of this height force
rank \(\ge(\log M)^{1+\nu/C-o(1)}\), by applying the last bound for each
\(\zeta<\nu/C\). For example even a **single** true colour with
\(\ge n^\rho\) distinct retained horizontals, \(n\ge M^\sigma\), has this
rank with \(\nu=\sigma\rho\) among its [combined \(NW\)
classes](combined-mark-quadratic-class-bound.md): each individual class is
attained at only \(M^{o(1)}\) horizontals, has bounded-polynomial height,
and in the positive returned colour is a unit square on both actual axes.
This first statement concerns the span **across** positions.

## 2. Superlogarithmically many true rooted marks at each position

Use the [deterministic banks, bounded-arity shift lemma, and
normalizations](odd-pole-and-transposed-logarithmic-class-rank.md): at one
exact \(p,d\ne0\) there are \(\ge n^\rho\) real colours with pairwise
disjoint prime supports, each with \(\ge n^\rho\) distinct genuine horizontal
values. Use the uniform distribution on distinct positions in those banks.
Write \(J=P/Q,\) \(Q(H)=27H^3,\) \(P(0)=-d^3\). Reserve one colour for
independent anchors \(a_1,\ldots,a_m\); independently draw
\(\lfloor n^\lambda\rfloor\) receivers per colour in
\(\lfloor n^\lambda\rfloor\) other predetermined real colours. Fix the
tested positional arity \(k_0\). At that arity take \(C_* >0\) an upper
height exponent for the canonical class of any nonzero product of at most
\(k_0\) differences \(J(a)-J(h_j)\). It is a constant: multiply the absolute
numerators and denominators of that bounded list. Choose, for example,
\[
 m=\lfloor(\log M)^{1+\zeta}\rfloor,\qquad
 C_*\zeta<\sigma\rho/4,\quad
 (2k_0+4)\lambda<\rho/4 .
\]
For any tuple of at most \(k_0\) distinct receiver positions, expose its
actual values \(h_j\) and then the anchors in order. Only count failures
with the exposed values distinct in \(J\) and regular. All zero, repeated,
and fixed-list singular positions cost \(O(n^{-\rho})\) per one- or two-position
test by bounded degree, with \(O((m+n^{2\lambda})^2)\) tests. Optional one
old \(NW\) background per receiver is independent for every such tuple
after its separate, bounded-arity class test (leave one used receiver free).

Let \(V_{i-1}\) be the span of all previous rooted marks at these receivers
and any selected old backgrounds. It has rank at most \(k_0 m+k_0\).
A **first** new dependence at step \(i\) requires some nonempty subset of
the newly added \(\le k_0\) marks to have class in \(V_{i-1}\). Orient every
raw mark as \(J(h_j)-J(a_i)\); the common sign change in a fixed word does
not affect the uniform fixed-class estimate in the variable \(a_i\).
That word has class height \(\le M^{C_*}\). By §1 there are only
\(M^{C_*\zeta+o(1)}\) possible old classes of this size, even though the
space itself may have far more. The odd pole for a singleton and the two
simple roots for longer words bound the number of \(a_i\) for each class
by \(M^{o(1)}\). Thus the unconditional chance of this failure and
regular previous exposures is \(\ll_{k_0}M^{C_*\zeta+o(1)}n^{-\rho}\):
the next anchor is an independent draw, not a draw conditional on all
later tests succeeding. A union bound over \(O_{k_0}(m n^{2k_0\lambda})\)
stages/tuples succeeds. In particular the entire raw array across any
\(\le k_0\) tested positions has full rational class rank simultaneously.

As in the logarithmic argument, after these draws remove the
\(O(m^2)\) colours at which an anchor denominator or a nonzero anchor-image
difference vanishes at a marked prime; each such bounded-height primitive
integer has only boundedly many prime divisors in the polynomial bands.
On every remaining position at most two raw indices have a zero at either
of its two real crossed axes. Remove these and take the kernel of the two
Legendre sign linear forms: dimension **at least \(m-4\)**. Each direction
there gives an absolute unit square at both axes, and every nonzero
direction is globally nonsquare. More generally for any \(s\le k_0\) chosen
positions the joint kernel of the at most \(2s\) sign forms after deleting
at most \(2s\) indices has dimension \(\ge m-4s\); use this single
subspace on those \(s\) receivers. The full raw independence just proved
still holds before local restriction. Neither conclusion says that a
single such basis works for polynomially many positions or colours.

The integer-normalized \(V_i(h)=Q(a_i)^2(J(h)-J(a_i))\) propagates *all*
raw values along each retained genuine \(D,L\) edge with unit receiving
denominators, even where a foreign mark becomes zero. As before,
fixed-size graph certificates can be imposed uniformly on every choice
of boundedly many anchor indices, since that costs only a power of \(m\).
This does not choose private edge factors for the entire growing graph.

## 3. What changes at the genuinely varying primes?

At one marked prime \(\ell\), for an exposed receiver score residue
\(c=J(h)\bmod\ell\), the normalized anchor signs are exactly
\(\chi_\ell(c-J(a_i))\) away from the zero coordinates. Thus, on **any
prescribed list of receiver-prime cells** \((\ell,c)\) of size \(t\), removing
the at most \(t\) zero indices and taking the joint sign kernel gives one
common subspace of dimension \(\ge m-2t\), regardless of how many
actual blocks lie in those cells. Repetitions of a residue at a *different*
prime must count as distinct cells. The rich-colour hierarchy supplies
polynomially many distinct primes, not \(t=o(m)\) globally.

There is a precise complete-mean bound but a remaining sparse-weight
obstacle. For fixed good \(\ell\) and distinct \(c_i=J(a_i)\bmod\ell\),
prescribe \(r\) independent binary parity constraints on the \(m\) signs,
with any fixed right sides. For unmarked \(c\notin\{c_i\}\), expand the
\(r\) sign-equality indicators by orthogonality. Every nonidentity term is
the quadratic character of a product of *distinct* linear factors, of
degree at most \(m\). The [complete Weil bound](https://doi.org/10.1073/pnas.34.5.204)
and deleting the at most \(m\) punctures give
\[
 \#\{c:\text{all constraints hold},\ c\notin\{c_i\}\}
  \le 2^{-r}\ell + (m-1)\sqrt\ell + m.
\]
This is uniform in the masks and right sides, so for arbitrary
receiver weights it implies an exceptional fraction at most
\((2^{-r}\ell + m\sqrt\ell+m)\max_c\Pr(J(h)\equiv c\bmod\ell)\),
capped at 1 (apart from mass at the marked residues). Nothing proved
here makes the *true variable-prime conditional* maximum
\(o(1/(m\sqrt\ell))\); an unconditional bound at one fixed exact \(h\) is
not that statement. Nor can one average independently over \(\ell\) and
\(h\): the true recorded modulus belongs to that block. For an adaptive
subspace chosen at each position the parity tests even pass by definition.
Thus this complete estimate and the global class rank cannot replace a
weighted distribution or large-sieve estimate at the actual axes.
