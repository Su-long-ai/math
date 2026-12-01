# A07 — absolute thinness of central hyperplanes and the zero secant determinant

**Status: PROVED.**  These are exact \(M^{o(1)}\) deletions inside every prescribed nonzero fixed level.  The full generic fixed-level target remains open.

Work with
\[
f(u)=u^3+\kappa u,
\qquad
\tau=f(u_1)-f(u_2)-f(u_3)+f(u_4)\ne0.
\]
Use the side coordinates
\[
P=u_1+u_4,\quad N=u_2+u_3,\quad
r=u_1-u_4,\quad s=u_2-u_3,
\]
\[
h=P-N,\quad T=P+N,\quad
u=r+s,\quad v=r-s.
\]
Then
\[
\boxed{
16\tau
=
h(3T^2+3u^2+3v^2+h^2+16\kappa)+6Tuv.
}
\tag{1}
\]
The square defect is
\[
\boxed{
2q=hT+uv.
}
\tag{2}
\]

The inverse linear map is
\[
u_1=\frac{T+h+u+v}{4},\quad
u_4=\frac{T+h-u-v}{4},
\]
\[
u_2=\frac{T-h+u-v}{4},\quad
u_3=\frac{T-h-u+v}{4}.
\tag{3}
\]

All counts below concern ordered four-distinct actual records; imposing integrality/parity and membership in the physical root set can only reduce them.

## 1. The four coordinate hyperplanes are subpower

### \(h=0\)

Equation (1) becomes
\[
6Tuv=16\tau.
\]
Since \(\tau\ne0\), all three factors are nonzero and their product is fixed.  Ordered divisor factorization gives
\[
O_\eta(M^\eta)
\]
triples \((T,u,v)\), hence records.

### \(T=0\)

Now
\[
16\tau=h(h^2+16\kappa+3u^2+3v^2).
\]
Thus \(h\mid16\tau\), and for each signed divisor \(h\),
\[
u^2+v^2
=
\frac{16\tau/h-h^2-16\kappa}{3}.
\]
A fixed nonzero sum-of-two-squares target has divisor-many representations.  If the target is zero, then \(u=v=0\), forcing same-side repetitions in (3).  Hence the four-distinct branch is again \(M^{o(1)}\).

### \(u=0\) or \(v=0\)

For \(u=0\),
\[
16\tau=h(h^2+16\kappa+3T^2+3v^2).
\]
Again \(h\mid16\tau\), followed by a fixed binary sum-of-squares norm in \((T,v)\).  Its zero target forces repetitions.  The \(v=0\) case is identical.

Therefore
\[
\boxed{
\#\{hTuv=0\}\ll_{P,\eta}M^\eta
}
\tag{4}
\]
on every nonzero four-distinct level.

## 2. The exact square-defect zero slice is subpower

Assume
\[
q=0.
\]
By (2),
\[
uv=-hT.
\tag{5}
\]
The case \(h=0\) is impossible by Section 1 and \(\tau\ne0\), so \(h\ne0\) and \(h\mid16\tau\).

Put
\[
S=u+v.
\]
Since
\[
u^2+v^2=S^2+2hT,
\]
substitution into (1) gives
\[
\boxed{
3\bigl(S-(T-h)\bigr)\bigl(S+(T-h)\bigr)
=
\frac{16\tau}{h}-4h^2-16\kappa.
}
\tag{6}
\]

If the right side is nonzero, divisor factorization fixes \((S,T)\) in \(M^{o(1)}\) ways, then (5) and \(u+v=S\) give at most two ordered pairs \((u,v)\).

If the right side vanishes, then
\[
S=\pm(T-h).
\]
For \(S=T-h\), equations \(u+v=T-h,\ uv=-hT\) give
\[
\{u,v\}=\{T,-h\}.
\]
Substitution into (3) forces \(u_1=u_2\) or \(u_1=u_3\).  For \(S=h-T\), one gets
\[
\{u,v\}=\{h,-T\},
\]
forcing \(u_4=u_2\) or \(u_4=u_3\).  These are cross-side repetitions and are absent.

Hence
\[
\boxed{
m_{\tau,q=0}\ll_{P,\eta}M^\eta.
}
\tag{7}
\]

This is much sharper than the general fixed-\(q\) target-scale row bound \(O(M^\eta n)\).

## 3. The integer zero secant-determinant slice is subpower

Orient the two opposite-sign chords as
\[
(u_1,u_2),\qquad(u_3,u_4),
\]
and put
\[
d_1=u_1-u_2,\quad d_2=u_3-u_4,
\]
\[
s_1=u_1+u_2,\quad s_2=u_3+u_4.
\]
The secant determinant used in the first-prime theorem is
\[
\Delta=d_1d_2(s_2-s_1).
\tag{8}
\]
Four-distinctness gives \(d_1d_2\ne0\).  Thus \(\Delta=0\) means
\[
s_1=s_2=s.
\]

The binary cubic difference identity gives
\[
4\tau
=
(d_1-d_2)
(d_1^2+d_1d_2+d_2^2+3s^2+4\kappa).
\tag{9}
\]
Set
\[
h=d_1-d_2,\qquad k=d_1+d_2.
\]
Then \(h\ne0\), \(h\mid4\tau\), and
\[
\boxed{
3k^2+12s^2
=
\frac{16\tau}{h}-h^2-16\kappa.
}
\tag{10}
\]
For every divisor \(h\), this is a fixed positive-definite binary norm and has \(M^{o(1)}\) integer solutions.

If the right side is zero, then \(k=s=0\), which gives
\[
u_1=u_4,\qquad u_2=u_3,
\]
again excluded.

Therefore
\[
\boxed{
m_{\tau,\Delta=0}\ll_{P,\eta}M^\eta.
}
\tag{11}
\]

This is the integer analogue of main's finite-field deletion \(\Delta\not\equiv0\pmod p\), but it requires no prime mark and applies uniformly even to levels such as \(\tau=\pm1\).

## 4. Consequence for the generic residual

A hypothetical superlinear fixed level may be trimmed at negligible cost so that every surviving record satisfies
\[
\boxed{
hTuvq\Delta\ne0.
}
\tag{12}
\]

These are exact integer nondegeneracies, not merely nonvanishing modulo a selected first prime.

They remove several natural central/parabolic degeneracies before any pairwise incidence argument and strengthen the prime-free branch of A07.
