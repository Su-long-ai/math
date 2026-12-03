# C03 checkpoint 17 — two distinct first primes make the joint first-line code globally constant-fibre

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED two-prime CRT closure of the checkpoint-16 resonance on the live upper band. Scalar eighth remains OPEN.

Checkpoint 16 classified the exact algebra of two fixed outer arms before using the full prime-window arithmetic. If the two canonical slopes differ, one joint first-line code already determines the common inner pair uniquely. If the slopes agree, the two first lines can coincide, and after forgetting modular integrality an explicit outer resonance can leave a one-parameter family.

On the actual heavy first-prime branch from checkpoint 14, the two arm primes are distinct and large. The second B03 congruence on each arm is a genuine quadratic congruence in the common inner parameter. The product of the two distinct first primes is larger than the entire physical root interval.

Therefore the apparent one-parameter resonance has at most four physical points.

The durable conclusion is:

\[
\boxed{
\text{fixed two-arm joint first-line code}
\Longrightarrow
O(1)\text{ common inner pair vertices}
}
\tag{1}
\]

on the live distinct-prime upper band.

No second-lift value and no exact carry is fixed.

## 1. Live first-prime scale

The one-prime heavy inverse works with
\[
A\subset[1,M],
\qquad
|A|=n,
\qquad
M\asymp n^2.
\tag{2}
\]

On an amplitude band
\[
\lambda\ge n^{-\sigma},
\qquad
0\le\sigma<1/5,
\]
the retained genuine first primes lie in a fixed-ratio interval
\[
\boxed{
p\asymp
\frac{\lambda^4n^2}{D},
}
\tag{3}
\]
where
\[
D=M^{o(1)}
\]
is the binary exact-score divisor loss.

Checkpoint 14 reduces the main weighted theta to the branch
\[
\boxed{
p_0\ne p_1.
}
\tag{4}
\]

Hence
\[
\frac{p_0p_1}{M}
\gg
\frac{\lambda^8n^4}{D^2M}
\asymp
\frac{\lambda^8n^2}{D^2}.
\tag{5}
\]

Using
\[
\lambda\ge n^{-\sigma},
\]
\[
\boxed{
\frac{p_0p_1}{M}
\ge
n^{2-8\sigma-o(1)}
\longrightarrow\infty
}
\tag{6}
\]
because \(\sigma<1/5\).

Thus, for sufficiently large \(n\),
\[
\boxed{
p_0p_1>M.
}
\tag{7}
\]

## 2. Harmless prime congruence restriction

C01 already observes that the first-prime pool may be restricted, at constant density and no exponent cost, to
\[
\boxed{
p\equiv11\pmod{12}.
}
\tag{8}
\]

For such a prime,
\[
\gcd(3,p-1)=1.
\]
Therefore
\[
a^3\equiv1\pmod p
\]
has only the solution
\[
a\equiv1\pmod p.
\]

On the live generic nonzero-cofactor cell,
\[
a\ne1.
\]

Hence for every canonical slope on this branch,
\[
\boxed{
1-a^3\not\equiv0\pmod p.
}
\tag{9}
\]

The finitely many primes dividing the fixed cubic leading coefficient may also be discarded harmlessly.

## 3. Recall the two-arm joint first-line equations

Fix the two outer pair vertices
\[
\mathsf U_0=(x_0,w_0),
\qquad
\mathsf U_1=(x_1,w_1).
\]

For a common inner pair
\[
\mathsf V=(y,z),
\]
arm \(i\) has first-prime/canonical-first-line data
\[
(p_i,a_i,U_i),
\]
where
\[
x_i-y-a_i(z-w_i)=p_iU_i.
\tag{10}
\]

Equivalently,
\[
\boxed{
y+a_i z=C_i,
\qquad
C_i=x_i+a_iw_i-p_iU_i.
}
\tag{11}
\]

Checkpoint 16 proves:

- if \(a_0\ne a_1\), (11) determines \((y,z)\) uniquely;
- if \(a_0=a_1=a\), a common inner pair exists only if
  \[
  C_0=C_1=:C,
  \]
  in which case
  \[
  y=C-a z.
  \tag{12}
  \]

Thus only the equal-slope coincident-line branch needs new work.

## 4. Each arm imposes a genuine quadratic congruence on z

A physical canonical first line must satisfy not only the first lift, but the second B03 congruence
\[
P[z,w_i]-aP[x_i,y]\equiv0\pmod{p_i}.
\tag{13}
\]

Substitute
\[
y=C-a z.
\]

Define
\[
\boxed{
F_i(z)
=
P[z,w_i]-aP[x_i,C-a z].
}
\tag{14}
\]

For
\[
P(X)=AX^3+BX^2+CX+D,
\qquad A\ne0,
\]
the divided difference is quadratic:
\[
P[r,s]
=
A(r^2+rs+s^2)+B(r+s)+C.
\]

Exactly as in checkpoints 15--16, the coefficient of \(z^2\) in \(F_i\) is
\[
\boxed{
A(1-a^3).
}
\tag{15}
\]

By (9), this coefficient is nonzero modulo \(p_i\).

Therefore \(F_i\) is a genuine quadratic polynomial over
\[
\mathbf F_{p_i}
\]
and
\[
\boxed{
\#\{z\bmod p_i:F_i(z)\equiv0\pmod{p_i}\}\le2.
}
\tag{16}
\]

No second-lift integer \(V_i\) is fixed; (16) only says that such an integer exists.

## 5. Two distinct primes give at most four CRT classes

Because
\[
p_0\ne p_1
\]
are primes, the moduli are coprime.

Each arm permits at most two residue classes for \(z\). Hence the simultaneous system
\[
F_0(z)\equiv0\pmod{p_0},
\]
\[
F_1(z)\equiv0\pmod{p_1}
\]
has at most
\[
\boxed{4}
\tag{17}
\]
residue classes modulo
\[
p_0p_1.
\]

By (7), the physical interval
\[
1\le z\le M
\]
has length smaller than the CRT modulus.

Therefore each CRT class contains at most one physical integer \(z\in[1,M]\).

Hence
\[
\boxed{
\#\{z\in[1,M]:
F_0(z)\equiv0\pmod{p_0},
\ F_1(z)\equiv0\pmod{p_1}
\}
\le4.
}
\tag{18}
\]

Equation (12) then fixes \(y\).

This proves the global constant-fibre theorem (1).

## 6. Checkpoint-16 resonance is physically closed

Checkpoint 16 found that, after forgetting the modular integrality conditions, an equal-slope coincident line could further satisfy
\[
w_0-w_1=-a^2(x_0-x_1)
\tag{19}
\]
and then
\[
p_0V_0-p_1V_1
\]
became constant along the algebraic line.

Equation (18) shows that on the actual distinct-prime upper band this line contains at most four physical common neighbours.

Therefore the checkpoint-16 resonance is a genuine algebraic identity family, but it is **not a large physical fibre** in the live problem.

No B04 voltage argument is needed to close this particular lane.

## 7. Joint first-line code is the correct bounded-charge state for the theta

Define the two-arm joint first-line code
\[
\boxed{
\mathcal J(V)
=
(p_0,a_0,U_0;\ p_1,a_1,U_1).
}
\tag{20}
\]

The outer pair vertices are already fixed by the theta.

From checkpoint 16 and (18),
\[
\boxed{
\#\{V:\mathcal J(V)=\mathcal J_0\}\le4
}
\tag{21}
\]
uniformly on the live distinct-prime generic branch.

This is stronger than the individual-arm full-label theorem in checkpoint 15 for the two-arm problem:

- no second lifts \(V_0,V_1\) are retained;
- no exact carries are retained;
- no physical anchor is added;
- the fibre is still absolute constant.

## 8. Polynomial theta forces polynomial first-line-code spread

Let the collision-biased theta have common-neighbour support
\[
L\ge n^{2\eta-o(1)}.
\]

Then (21) gives
\[
\boxed{
\#\{\mathcal J(V):V\in\mathcal V\}
\ge
L/4
\ge
n^{2\eta-o(1)}.
}
\tag{22}
\]

Thus the two-arm family is already polynomially broad in the genuine first-line data
\[
(p_0,a_0,U_0;\ p_1,a_1,U_1).
\]

No second-lift richness is needed to force this breadth.

## 9. Coordinate-rich consequence

There are six scalar coordinates in (20):
\[
p_0,\ a_0,\ U_0,\ p_1,\ a_1,\ U_1.
\]

From (22), at least one coordinate set has cardinality
\[
\boxed{
n^{\eta/3-o(1)}.
}
\tag{23}
\]

For the slope coordinates, the cofactor phase map
\[
a\mapsto a-a^{-1}
\]
has fibres at most two, so slope richness is equivalent up to constants to genuine cofactor-phase richness.

Hence every collision-biased theta contains a polynomial substructure that is rich in at least one of:

- first prime on arm 0;
- cofactor phase on arm 0;
- first lift on arm 0;
- first prime on arm 1;
- cofactor phase on arm 1;
- first lift on arm 1.

This is a stronger and cleaner successor than the checkpoint-15 phase/first-lift/second-lift trichotomy.

## 10. Interaction with exact carries

Checkpoint 14 independently proves that the same theta has polynomially many distinct exact carries
\[
t_0,
\qquad
t_1=t_0-\Delta.
\]

Thus the live output now has **simultaneous** breadth in:

1. exact carry;
2. two-arm joint first-line code.

A large family cannot hide in one carry or one canonical first-line configuration.

## 11. Updated frontier

Combining checkpoints 11--17, a scalar excess on the upper heavy band forces, with only constant/subpower losses:

\[
\boxed{
\text{unit-modulus coefficients}
\to
\text{one phase sector}
\to
\text{positive cell square}
\to
\text{collision-size-biased theta}
\to
\text{nonzero multi-carry theta}
\to
\text{distinct-prime theta}
\to
\text{constant-fibre joint first-line code}.
}
\]

The remaining problem is no longer a multiplicity/fibre problem on the theta.

It is a **dispersion/cancellation problem across many distinct joint first-line codes**.

The next high-value question is whether one of the guaranteed rich coordinates in (23) can be inserted into the current B09/A01 operator before the final positive row collapse. In particular:

- prime-rich lane \(\to\) A01 first-prime large sieve;
- phase-rich lane \(\to\) B01 cofactor-phase operator;
- first-lift-rich lane \(\to\) C04/B04 lift-voltage square function.

A positive cardinality argument alone is not claimed to close the scalar theorem.