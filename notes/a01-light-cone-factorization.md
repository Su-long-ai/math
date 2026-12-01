# A01 — light-cone factorization of the Type-II determinant

Status: **PROVED.**  This strengthens and simplifies the fixed
\((t,\Delta)\) fibre argument.

Recall
\[
t=jq-j'q',
\qquad
\Delta=jq'-j'q.
\]
Adding and subtracting gives the two exact identities
\[
\boxed{
t+\Delta=(j-j')(q+q'),
}
\tag{1}
\]
\[
\boxed{
t-\Delta=(j+j')(q-q').
}
\tag{2}
\]

Their product is the determinant norm
\[
t^2-\Delta^2
=
(j^2-j'^2)(q^2-q'^2),
\]
but (1)--(2) contain strictly more factor-level information.

## 1. Explicit divisor parametrization of a determinant cell

Assume
\[
t+\Delta\ne0,\qquad t-\Delta\ne0.
\]
Choose signed divisors
\[
h_-=j-j'\mid t+\Delta,
\qquad
h_+=j+j'\mid t-\Delta.
\]
Then
\[
q_+=q+q'=\frac{t+\Delta}{h_-},
\qquad
q_-=q-q'=\frac{t-\Delta}{h_+}.
\]
The four Type-II coordinates are recovered by
\[
j=\frac{h_++h_-}{2},
\qquad
j'=\frac{h_+-h_-}{2},
\]
\[
q=\frac{q_++q_-}{2},
\qquad
q'=\frac{q_+-q_-}{2},
\tag{3}
\]
subject only to the required integrality/parity conditions.

For fixed nonzero \(j,q\), the cofactor equation
\[
q=3ay^2+(3aj+2b)y+(aj^2+bj+c)
\]
has at most two integer roots \(y\), and then \(x=y+j\) is fixed.
The primed pair has the same bound.

Consequently one obtains the explicit estimate
\[
\boxed{
m(t,\Delta)
\le
C_P\,
\tau(|t+\Delta|)\tau(|t-\Delta|)
}
\tag{4}
\]
up to an absolute signed-divisor/parity factor.  In particular
\[
m(t,\Delta)\ll_{P,\eta}M^\eta
\]
whenever \(|t|,|\Delta|\ll_PM^3\).

This gives a completely elementary proof of the determinant-fibre
theorem; no Pell equation or quadratic-field ideal count is needed.

## 2. The light-cone exceptional values are exactly the old degenerate ones

The only failure of the divisor parametrization is
\[
t+\Delta=0
\quad\text{or}\quad
t-\Delta=0,
\]
that is,
\[
\Delta=\pm t.
\]
These are exactly the norm-degenerate cells isolated previously.

On the retained first-prime family,
\[
p\mid t,\qquad p\nmid\Delta,
\]
so neither equality can occur.  Thus every retained record admits the
factorization (1)--(3).

## 3. First-prime separation in light-cone coordinates

At a retained first prime,
\[
t\equiv0\pmod p,\qquad \Delta\not\equiv0\pmod p.
\]
Hence
\[
t+\Delta\equiv\Delta\not\equiv0\pmod p,
\qquad
t-\Delta\equiv-\Delta\not\equiv0\pmod p.
\]
By (1)--(2),
\[
\boxed{
p\nmid
(j-j')(j+j')(q-q')(q+q').
}
\tag{5}
\]

Thus the large first prime divides the *sum* of the two light-cone
coordinates,
\[
(t+\Delta)+(t-\Delta)=2t,
\]
while dividing neither coordinate separately.

Equivalently, put
\[
U=t+\Delta,\qquad V=t-\Delta.
\]
Then every retained record satisfies
\[
\boxed{
U+V\equiv0\pmod p,\qquad UV\not\equiv0\pmod p,
}
\tag{6}
\]
with the internal factorizations
\[
U=h_-q_+,\qquad V=h_+q_-.
\tag{7}
\]

This is an exact two-product Type-II form.

## 4. Primitive conductor revisited

If
\[
d=\gcd(t,\Delta),\qquad t=dT,\quad\Delta=dD,\quad(T,D)=1,
\]
then
\[
U=d(T+D),\qquad V=d(T-D).
\]
A retained first prime satisfies
\[
p\mid T,\qquad p\nmid dD,
\]
and therefore
\[
T+D\equiv D,\qquad T-D\equiv-D\pmod p
\]
are both units.

So the primitive-conductor statement can be phrased as:

> the first prime couples two nonzero light-cone products
> \(h_-q_+\) and \(h_+q_-\) by an additive relation modulo \(p\), while
> avoiding every individual factor.

This is the cleanest exact dictionary currently available for a
genuinely signed Type-II dispersion step.

## 5. Remaining target in these coordinates

The active row theorem can now be viewed as a statement about how many
score rows can support exact records whose two nonzero factor products
\(U,V\) add to the same \(2t\) and are opposite modulo the real first
prime.

The light-cone factorization removes all local ambiguity in a fixed
determinant cell; what remains is cancellation / incidence **between**
many different divisor factorizations of different \(U,V\).
